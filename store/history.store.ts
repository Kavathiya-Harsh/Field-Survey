import { create } from 'zustand';
import { Survey } from '@/features/survey/types';

interface HistoryState {
  searchQuery: string;
  priorityFilter: 'all' | 'high' | 'medium' | 'low';
  sortOrder: 'desc' | 'asc';
  
  setSearchQuery: (query: string) => void;
  setPriorityFilter: (filter: 'all' | 'high' | 'medium' | 'low') => void;
  setSortOrder: (order: 'desc' | 'asc') => void;
  
  // Helper function to process surveys array based on current state
  getFilteredAndSortedSurveys: (surveys: Survey[]) => Survey[];
}

export const useHistoryStore = create<HistoryState>((set, get) => ({
  searchQuery: '',
  priorityFilter: 'all',
  sortOrder: 'desc',
  
  setSearchQuery: (searchQuery) => set({ searchQuery }),
  
  setPriorityFilter: (priorityFilter) => set({ priorityFilter }),
  
  setSortOrder: (sortOrder) => set({ sortOrder }),
  
  getFilteredAndSortedSurveys: (surveys) => {
    const { searchQuery, priorityFilter, sortOrder } = get();
    
    let result = [...surveys];
    
    if (priorityFilter !== 'all') {
      result = result.filter(s => s.priority === priorityFilter);
    }
    
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      result = result.filter(s => 
        s.id.toLowerCase().includes(q) ||
        s.siteName.toLowerCase().includes(q) || 
        s.clientName.toLowerCase().includes(q)
      );
    }
    
    result.sort((a, b) => {
      if (sortOrder === 'desc') {
        return b.createdAt - a.createdAt;
      }
      return a.createdAt - b.createdAt;
    });
    
    return result;
  }
}));
