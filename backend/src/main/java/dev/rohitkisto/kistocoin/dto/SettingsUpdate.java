package dev.rohitkisto.kistocoin.dto;

public class SettingsUpdate {
    private Integer difficulty;
    private Long miningReward;
    
    public Integer getDifficulty() {
        return difficulty;
    }

    public void setDifficulty(int difficulty) {
        this.difficulty = difficulty;
    }

    public Long getMiningReward() {
        return miningReward;
    }
    
    public void setMiningReward(long miningReward) {
        this.miningReward = miningReward;
    } 
}
