package dev.rohitkisto.kistocoin.repository;

import java.util.ArrayList;
import java.util.List;

import org.springframework.stereotype.Repository;

import dev.rohitkisto.kistocoin.model.Block;
import dev.rohitkisto.kistocoin.model.Transaction;

@Repository
public class BlockchainRepository {
    private final List<Block> chain;
    private final List<Transaction> pendingTransactions;

    public BlockchainRepository() {
        this.chain = new ArrayList<>();
        this.pendingTransactions = new ArrayList<>();

        createGenesisBlock();
    }

    private void createGenesisBlock() {
        chain.add(new Block("0", new ArrayList<>(), 0));
    }

    public List<Block> getChain() {
        return chain;
    }

    public void addBlock(Block block) {
        chain.add(block);
    }

    public Block getLatestBlock() {
        return chain.get(chain.size() - 1);
    }
    
    public int size() {
        return chain.size();
    }

    public List<Transaction> getPendingTransactions() {
        return pendingTransactions;
    }
}
