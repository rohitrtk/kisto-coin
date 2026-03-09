package dev.rohitkisto.kistocoin.service;

import org.springframework.stereotype.Service;

import dev.rohitkisto.kistocoin.model.Block;
import dev.rohitkisto.kistocoin.model.Blockchain;
import dev.rohitkisto.kistocoin.repository.BlockchainRepository;
import dev.rohitkisto.kistocoin.settings.BlockchainSettings;

@Service
public class MiningService {
    private final Blockchain blockchain;
    private final BlockchainRepository repository;
    private final BlockchainSettings settings;

    public MiningService(Blockchain blockchain, BlockchainRepository repository, BlockchainSettings settings) {
        this.blockchain = blockchain;
        this.repository = repository;
        this.settings = settings;
    }

    public void mine(String rewardAddress) {
        var pendingTransactions = repository.getPendingTransactions();
        var latestBlock = repository.getLatestBlock();
        var nextHeight = repository.size();

        var miningReward = settings.getMiningReward();
        var difficulty = settings.getDifficulty();

        Block block = blockchain.minePendingTransactions(
            pendingTransactions, 
            latestBlock, 
            rewardAddress, 
            miningReward, 
            difficulty, 
            nextHeight
        );

        repository.addBlock(block);
        pendingTransactions.clear();
    }
}
