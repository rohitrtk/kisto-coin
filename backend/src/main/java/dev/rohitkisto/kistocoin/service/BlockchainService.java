package dev.rohitkisto.kistocoin.service;

import java.util.List;
import java.util.Map;

import org.springframework.stereotype.Service;

import dev.rohitkisto.kistocoin.model.Block;
import dev.rohitkisto.kistocoin.model.Blockchain;
import dev.rohitkisto.kistocoin.model.Transaction;
import dev.rohitkisto.kistocoin.repository.BlockchainRepository;
import dev.rohitkisto.kistocoin.settings.BlockchainSettings;

@Service
public class BlockchainService {
    private final Blockchain blockchain;
    private final BlockchainRepository repository;
    private final BlockchainSettings settings;

    public BlockchainService(
        Blockchain blockchain, 
        BlockchainRepository repository,
        BlockchainSettings settings
    ) {
        this.blockchain = blockchain;
        this.repository = repository;
        this.settings = settings;
    }

    public List<Block> getBlocks(int offset, int count) {
        var chain = repository.getChain();

        int start = Math.min(offset, chain.size());
        int end = Math.min(offset + count, chain.size());

        return chain
            .reversed()
            .subList(start, end);
    }

    public Block getBlock(int height) {
        var chain = repository.getChain();
        return chain.get(height);
    }

    public boolean addTransaction(Transaction tx) {
        var chain = repository.getChain();
        var pendingTransactions = repository.getPendingTransactions();

        return blockchain.addTransaction(
            chain,
            pendingTransactions,
            tx
        );
    }

    public boolean isChainValid() {
        return blockchain.isChainValid(repository.getChain(), settings.getDifficulty());
    }

    public Map<String, Long> getBalances(List<String> addresses) {
        return blockchain.getBalances(repository.getChain(), addresses);
    }

    public Long getBalance(String address) {
        return blockchain.getBalance(repository.getChain(), address);
    }

    public int size() {
        return repository.size();
    }
}
