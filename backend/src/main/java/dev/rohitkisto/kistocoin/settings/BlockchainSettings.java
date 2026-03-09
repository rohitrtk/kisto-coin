package dev.rohitkisto.kistocoin.settings;

import org.springframework.context.annotation.Configuration;

import dev.rohitkisto.kistocoin.util.UnitUtil;

@Configuration
public class BlockchainSettings {
    
    private int difficulty;
    private long miningReward;
    
    public BlockchainSettings() {
        difficulty = 4;
        miningReward = UnitUtil.kToT(100);
    }

    public synchronized int getDifficulty() {
        return difficulty;
    }

    public synchronized void setDifficulty(int difficulty) {
        this.difficulty = difficulty;
    }

    public synchronized long getMiningReward() {
        return miningReward;
    }

    public synchronized void setMiningReward(long miningReward) {
        this.miningReward = miningReward;
    }
}
