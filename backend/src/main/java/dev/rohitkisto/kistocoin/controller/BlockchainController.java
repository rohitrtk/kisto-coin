package dev.rohitkisto.kistocoin.controller;

import java.util.List;
import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import dev.rohitkisto.kistocoin.dto.ApiResponse;
import dev.rohitkisto.kistocoin.dto.Paginated;
import dev.rohitkisto.kistocoin.model.Block;
import dev.rohitkisto.kistocoin.service.BlockchainService;
import dev.rohitkisto.kistocoin.service.MiningService;

@RestController
@RequestMapping("/blockchain")
public class BlockchainController {
    private final BlockchainService blockchainService;
    private final MiningService miningService;

    public BlockchainController(BlockchainService blockchainService, MiningService miningService) {
        this.blockchainService = blockchainService;
        this.miningService = miningService;
    }

    @GetMapping("/getBlockchain")
    public ResponseEntity<ApiResponse<Paginated<Block>>> getChain(
        @RequestParam(defaultValue = "20") Integer count,
        @RequestParam(defaultValue = "0") Integer offset,
        @RequestParam(required = false, defaultValue = "1") Integer level
    ) {
        var chain = blockchainService.getBlocks(offset, count);
        var size = blockchainService.size();
        return ResponseEntity.ok(new ApiResponse<>(new Paginated<>(chain, size)));
    }
    
    @GetMapping("/isValid")
    public ResponseEntity<ApiResponse<Boolean>> isChainValid() {
        var valid = blockchainService.isChainValid();
        return ResponseEntity.ok(new ApiResponse<>(valid));
    }

    @PostMapping("/getBalances")
    public ResponseEntity<ApiResponse<Map<String, Long>>> getBalances(@RequestBody List<String> addresses) {
        var balances = blockchainService.getBalances(addresses);
        return ResponseEntity.ok(new ApiResponse<>(balances));
    }

    @PostMapping("/getBalance")
    public ResponseEntity<ApiResponse<Long>> getBalance(@RequestBody String address) {
        var balance = blockchainService.getBalance(address);
        return ResponseEntity.ok(new ApiResponse<>(balance));
    }

    @GetMapping("/mineLatestBlock/{address}")
    public ResponseEntity<ApiResponse<Boolean>> mineLatestBlock(@PathVariable String address) {
        miningService.mine(address);
        return ResponseEntity.ok(new ApiResponse<>(true));
    }
}
