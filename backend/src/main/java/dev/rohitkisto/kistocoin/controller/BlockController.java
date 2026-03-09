package dev.rohitkisto.kistocoin.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import dev.rohitkisto.kistocoin.dto.ApiResponse;
import dev.rohitkisto.kistocoin.model.Block;
import dev.rohitkisto.kistocoin.service.BlockchainService;

@RestController
@RequestMapping("/block")
public class BlockController {
    private final BlockchainService blockchainService;

    public BlockController(BlockchainService blockchainService) {
        this.blockchainService = blockchainService;
    }

    @GetMapping("/{height}")
    public ResponseEntity<ApiResponse<Block>> getBlock(@PathVariable Integer height) {
        if(height < 0) {
            return ResponseEntity
                .badRequest()
                .build();
        } else if(height > blockchainService.size()) {
            return ResponseEntity
                .notFound()
                .build();
        }

        var block = blockchainService.getBlock(height);
        return ResponseEntity.ok(new ApiResponse<>(block));
    }
}
