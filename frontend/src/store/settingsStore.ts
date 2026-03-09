import { create } from 'zustand';

type Store = {
  difficulty: number;
  setDifficulty: (difficulty: number) => void;

  miningReward: number;
  setMiningReward: (miningReward: number) => void;
};

const useSettingsStore = create<Store>()((set) => ({
  difficulty: 0,
  miningReward: 0,

  setDifficulty: (difficulty) =>
    set((state) => ({
      ...state,
      difficulty,
    })),

  setMiningReward: (miningReward) =>
    set((state) => ({
      ...state,
      miningReward,
    })),
}));

export default useSettingsStore;
