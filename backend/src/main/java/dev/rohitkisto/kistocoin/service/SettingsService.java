package dev.rohitkisto.kistocoin.service;

import java.util.HashMap;
import java.util.Map;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

import dev.rohitkisto.kistocoin.dto.SettingsUpdate;
import dev.rohitkisto.kistocoin.settings.BlockchainSettings;
import dev.rohitkisto.kistocoin.util.UnitUtil;

@Service
public class SettingsService {
    private final BlockchainSettings settings;

    private static final Logger log = LoggerFactory.getLogger(SettingsService.class);

    public SettingsService(BlockchainSettings settings) {
        this.settings = settings;
    }

    public Map<String, Object> getSettings() {
        Map<String, Object> settingsMap = new HashMap<>();
        settingsMap.put("difficulty", settings.getDifficulty());
        settingsMap.put("miningReward", settings.getMiningReward());

        return settingsMap;
    }

    public Map<String, Object> updateSettings(SettingsUpdate updatedSettings) {
        var newDifficulty = updatedSettings.getDifficulty();
        if(newDifficulty != null) {
            if(newDifficulty <= 0) {
                log.warn("Tried to set invalid difficulty");
            } else {
                var oldDifficulty = settings.getDifficulty();
                settings.setDifficulty(newDifficulty);
                log.info("Updated difficulty from " + oldDifficulty + " to " + newDifficulty);
            }
        }

        var newMiningReward = updatedSettings.getMiningReward();
        if(newMiningReward != null) {
            if(newMiningReward <= UnitUtil.tToK(1)) {
                log.warn("Tried to set invalid mining reward");
            } else {
                var oldMiningReward = settings.getMiningReward();
                settings.setMiningReward(newMiningReward);
                log.info("Updated mining reward from " + oldMiningReward + " to " + newMiningReward);
            }
        }

        return getSettings();
    }
}
