package dev.rohitkisto.kistocoin.model;

import java.time.Instant;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;

@Component
public class Blockchain {

    private static final Logger log = LoggerFactory.getLogger(Blockchain.class);

    public boolean isChainValid(List<Block> blockchain, int difficulty) {
        Block currentBlock;
        Block previousBlock;
        String target = "0".repeat(difficulty);

        for(int i = 1; i < blockchain.size(); i++) {
            currentBlock = blockchain.get(i);
            previousBlock = blockchain.get(i - 1);

            if(!currentBlock.getHash().equals(currentBlock.calculateHash())) {
                return false;
            }

            if(!previousBlock.getHash().equals(currentBlock.getPreviousHash())) {
                return false;
            }

            if(!currentBlock.getHash().substring(0, difficulty).equals(target)) {
                return false;
            }
        }

        return true;
    }

    public Block minePendingTransactions( 
        List<Transaction> pendingTransactions,
        Block latestBlock,
        String rewardAddress, 
        long miningRewardKistos, 
        int difficulty,
        int nextHeight
    ) {
        log.info("Mining started for block " + (nextHeight - 1));

        long now = Instant.now().toEpochMilli();
        Transaction rewardTx = new Transaction(null, rewardAddress, miningRewardKistos, now, null);

        List<Transaction> blockTransactions = new ArrayList<>(pendingTransactions);
        blockTransactions.add(rewardTx);

        Block block = new Block(latestBlock.getHash(), blockTransactions, nextHeight);
        block.mineBlock(difficulty, rewardAddress);
        
        log.info("Mined block: " + block.getHash());

        return block;
    }

    public boolean addTransaction(
        List<Block> blockchain,
        List<Transaction> pendingTransactions,
        Transaction tx
    ) {
        if(tx.getFrom() == null || tx.getTo() == null) {
            log.info("Failed to add transaction - Missing from or to address.");
            return false;
        }

        if(!tx.verifySignature()) {
            log.info("Failed to add transaction - Signature could not be verified.");
            return false;
        }

        if(tx.getAmount() <= 0) {
            log.info("Failed to add transaction - Amount must be greater than 0.");
            return false;
        }

        long walletBalance = getBalance(blockchain, tx.getFrom());
        if(walletBalance < tx.getAmount()) {
            log.info("Failed to add transaction - Not enough funds.");
            return false;
        }

        List<Transaction> walletPendingTransactions = pendingTransactions
            .stream()
            .filter(w -> w.getFrom().equals(tx.getFrom()))
            .collect(Collectors.toList());

        if(walletPendingTransactions.size() > 0) {
            long walletPendingAmount = walletPendingTransactions
                .stream()
                .map(w -> w.getAmount())
                .reduce((long)0, (a, b) -> a + b);
            long totalAmount = walletPendingAmount + tx.getAmount();

            if(totalAmount > walletBalance) {
                log.info("Failed to add transaction - Not enough funds (Has Pending).");
                return false;
            }
        }

        pendingTransactions.add(tx);
        return true;
    }

    public Map<String, Long> getBalances(List<Block> blockchain, List<String> addresses) {
        Map<String, Long> balances = new HashMap<>();
        
        for(String address : addresses) {
            balances.put(address, (long)0);
        }

        for(Block b : blockchain) {
            for(Transaction tx : b.getTransactions()) {
                if(tx.getFrom() != null && balances.containsKey(tx.getFrom())) {
                    balances.put(tx.getFrom(), balances.get(tx.getFrom()) - tx.getAmount());
                }

                if(balances.containsKey(tx.getTo())) {
                    balances.put(tx.getTo(), balances.get(tx.getTo()) + tx.getAmount());
                }
            }
        }

        return balances;
    }

    public long getBalance(List<Block> blockchain, String address) {
        long balance = 0;

        for(Block b : blockchain) {
            for(Transaction tx : b.getTransactions()) {
                if(tx.getFrom() != null && tx.getFrom().equals(address)) {
                    balance -= tx.getAmount();
                } else if(tx.getTo().equals(address)) {
                    balance += tx.getAmount();
                }
            }
        }

        return balance;
    }
}
