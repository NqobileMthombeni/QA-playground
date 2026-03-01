import { collection, getDocs, updateDoc, doc, getDoc, setDoc, deleteDoc } from 'firebase/firestore';
import { db } from '../firebase';
import type { Bug, StatusChange } from '../types';

// Valid status transitions
const validTransitions: Record<string, string[]> = {
  open: ['in-progress', 'reopened'],
  'in-progress': ['resolved', 'open', 'reopened'],
  resolved: ['testing', 'reopened'],
  testing: ['closed', 'reopened'],
  closed: [], // Terminal state
  reopened: ['in-progress', 'open'],
};

/**
 * Generate next bug ID (simple counter-based for demo)
 * In production, you'd use Firestore's auto-generated IDs or a better strategy
 */
const generateBugId = async (): Promise<string> => {
  const bugsRef = collection(db, 'bugs');
  const allBugs = await getDocs(bugsRef);
  const nextNumber = allBugs.size + 1;
  return `BUG-${String(nextNumber).padStart(3, '0')}`;
};

export const bugServiceFirebase = {
  /**
   * Get all bugs with optional filtering
   */
  getAllBugs: async (filters?: {
    status?: string;
    severity?: string;
    priority?: string;
    searchTerm?: string;
  }): Promise<Bug[]> => {
    try {
      const bugsRef = collection(db, 'bugs');
      const querySnapshot = await getDocs(bugsRef);
      
      let bugs = querySnapshot.docs.map(docSnap => ({
        id: docSnap.id,
        ...docSnap.data(),
      })) as Bug[];

      // Apply filters
      if (filters?.status) {
        bugs = bugs.filter(bug => bug.status === filters.status);
      }
      if (filters?.severity) {
        bugs = bugs.filter(bug => bug.severity === filters.severity);
      }
      if (filters?.priority) {
        bugs = bugs.filter(bug => bug.priority === filters.priority);
      }
      if (filters?.searchTerm) {
        const term = filters.searchTerm.toLowerCase();
        bugs = bugs.filter(
          bug =>
            bug.title.toLowerCase().includes(term) ||
            bug.description.toLowerCase().includes(term) ||
            bug.id.toLowerCase().includes(term)
        );
      }

      return bugs;
    } catch (error) {
      console.error('Failed to fetch bugs:', error);
      throw new Error('Failed to fetch bugs from database');
    }
  },

  /**
   * Get a single bug by ID
   */
  getBugById: async (id: string): Promise<Bug | null> => {
    try {
      const bugDoc = await getDoc(doc(db, 'bugs', id));
      if (!bugDoc.exists()) return null;

      return {
        id: bugDoc.id,
        ...bugDoc.data(),
      } as Bug;
    } catch (error) {
      console.error('Failed to fetch bug:', error);
      throw new Error('Failed to fetch bug from database');
    }
  },

  /**
   * Create a new bug
   */
  createBug: async (
    bugData: Omit<Bug, 'id' | 'createdAt' | 'updatedAt' | 'statusHistory'>,
    currentUser: string
  ): Promise<Bug> => {
    try {
      // Default priority based on severity
      const defaultPriority = {
        critical: 'p0',
        high: 'p1',
        medium: 'p2',
        low: 'p3',
      }[bugData.severity] as Bug['priority'];

      const bugId = await generateBugId();
      const now = new Date().toISOString();

      const newBug = {
        id: bugId,
        ...bugData,
        priority: bugData.priority || defaultPriority,
        createdAt: now,
        updatedAt: now,
        createdBy: currentUser,
        statusHistory: [
          {
            status: 'open',
            changedBy: currentUser,
            changedAt: now,
            reason: 'Bug created',
          },
        ],
      };

      // Add to Firestore using custom ID
      await setDoc(doc(db, 'bugs', bugId), newBug);

      return newBug as Bug;
    } catch (error) {
      console.error('Failed to create bug:', error);
      throw new Error('Failed to create bug in database');
    }
  },

  /**
   * Update bug status with validation
   */
  updateBugStatus: async (
    id: string,
    newStatus: Bug['status'],
    currentUser: string,
    reason?: string
  ): Promise<Bug | null> => {
    try {
      const bugRef = doc(db, 'bugs', id);
      const bugSnap = await getDoc(bugRef);

      if (!bugSnap.exists()) return null;

      const bug = { id: bugSnap.id, ...bugSnap.data() } as Bug;

      // Validate transition
      if (!validTransitions[bug.status]?.includes(newStatus)) {
        throw new Error(
          `Invalid status transition: ${bug.status} → ${newStatus}. ` +
          `Valid transitions: ${validTransitions[bug.status]?.join(', ') || 'None (terminal state)'}`
        );
      }

      // Create status change record
      const statusChange: StatusChange = {
        status: newStatus,
        changedBy: currentUser,
        changedAt: new Date().toISOString(),
        reason,
      };

      // Update in Firestore
      await updateDoc(bugRef, {
        status: newStatus,
        updatedAt: new Date().toISOString(),
        statusHistory: [...(bug.statusHistory || []), statusChange],
      });

      // Return updated bug
      const updatedSnap = await getDoc(bugRef);
      return { id: updatedSnap.id, ...updatedSnap.data() } as Bug;
    } catch (error) {
      console.error('Failed to update bug status:', error);
      throw error;
    }
  },

  /**
   * Update an existing bug
   */
  updateBug: async (id: string, updates: Partial<Bug>): Promise<Bug | null> => {
    try {
      const bugRef = doc(db, 'bugs', id);
      const bugSnap = await getDoc(bugRef);

      if (!bugSnap.exists()) return null;

      await updateDoc(bugRef, {
        ...updates,
        updatedAt: new Date().toISOString(),
      });

      const updatedSnap = await getDoc(bugRef);
      return { id: updatedSnap.id, ...updatedSnap.data() } as Bug;
    } catch (error) {
      console.error('Failed to update bug:', error);
      throw new Error('Failed to update bug in database');
    }
  },

  /**
   * Delete a bug
   */
  deleteBug: async (id: string): Promise<boolean> => {
    try {
      const bugRef = doc(db, 'bugs', id);
      const bugSnap = await getDoc(bugRef);

      if (!bugSnap.exists()) return false;

      await deleteDoc(bugRef);
      return true;
    } catch (error) {
      console.error('Failed to delete bug:', error);
      throw new Error('Failed to delete bug from database');
    }
  },

  /**
   * Get bug statistics
   */
  getBugStats: async () => {
    try {
      const bugs = await bugServiceFirebase.getAllBugs();

      return {
        total: bugs.length,
        byStatus: {
          open: bugs.filter(b => b.status === 'open').length,
          inProgress: bugs.filter(b => b.status === 'in-progress').length,
          resolved: bugs.filter(b => b.status === 'resolved').length,
          testing: bugs.filter(b => b.status === 'testing').length,
          closed: bugs.filter(b => b.status === 'closed').length,
          reopened: bugs.filter(b => b.status === 'reopened').length,
        },
        byPriority: {
          p0: bugs.filter(b => b.priority === 'p0').length,
          p1: bugs.filter(b => b.priority === 'p1').length,
          p2: bugs.filter(b => b.priority === 'p2').length,
          p3: bugs.filter(b => b.priority === 'p3').length,
        },
        bySeverity: {
          critical: bugs.filter(b => b.severity === 'critical').length,
          high: bugs.filter(b => b.severity === 'high').length,
          medium: bugs.filter(b => b.severity === 'medium').length,
          low: bugs.filter(b => b.severity === 'low').length,
        },
      };
    } catch (error) {
      console.error('Failed to get bug stats:', error);
      throw new Error('Failed to get bug statistics');
    }
  },

  /**
   * Check if status transition is valid
   */
  isValidTransition: (currentStatus: string, newStatus: string): boolean => {
    return validTransitions[currentStatus]?.includes(newStatus) ?? false;
  },

  /**
   * Get valid next statuses for a given status
   */
  getValidTransitions: (status: string): string[] => {
    return validTransitions[status] || [];
  },
};
