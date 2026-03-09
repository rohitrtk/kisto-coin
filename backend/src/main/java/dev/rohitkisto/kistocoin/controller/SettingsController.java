package dev.rohitkisto.kistocoin.controller;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import dev.rohitkisto.kistocoin.dto.ApiResponse;
import dev.rohitkisto.kistocoin.dto.SettingsUpdate;
import dev.rohitkisto.kistocoin.service.SettingsService;

import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;


@RestController
@RequestMapping("/settings")
public class SettingsController {
    private final SettingsService settingsService;

    public SettingsController(SettingsService settingsService) {
        this.settingsService = settingsService;
    }

    @GetMapping("/")
    public ResponseEntity<ApiResponse<Map<String, Object>>> getSettings() {
        var settings = settingsService.getSettings();
        return ResponseEntity.ok(new ApiResponse<>(settings));
    }
 
    @PostMapping("update")
    public ResponseEntity<ApiResponse<Map<String, Object>>> updateSettings(@RequestBody SettingsUpdate updatedSettings) {
        var settings = settingsService.updateSettings(updatedSettings);
        return ResponseEntity.ok(new ApiResponse<>(settings));
    }
    
}
