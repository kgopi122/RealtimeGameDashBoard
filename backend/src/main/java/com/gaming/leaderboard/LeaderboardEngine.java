package com.gaming.leaderboard;

import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.TreeSet;

@Service
public class LeaderboardEngine {

    // O(1) lookups
    private final Map<String, Player> playerCache = new HashMap<>();
    
    // O(log N) sorted storage
    private final TreeSet<Player> leaderboard = new TreeSet<>(new PlayerComparator());

    public void updatePlayerScore(String playerId, int scoreToAdd) {
        if (playerCache.containsKey(playerId)) {
            // Step A: Player exists
            Player player = playerCache.get(playerId);
            
            // Step B: MUST remove from TreeSet BEFORE modifying fields 
            // to avoid breaking the red-black tree routing
            leaderboard.remove(player);
            
            // Step C: Update fields
            player.setScore(player.getScore() + scoreToAdd);
            player.setLastUpdatedTimestamp(System.nanoTime());
            
            // Step D: Re-insert the updated player object
            leaderboard.add(player);
        } else {
            // Step C: Player does not exist, instantiate a new Player
            Player newPlayer = new Player(playerId, scoreToAdd, System.nanoTime());
            playerCache.put(playerId, newPlayer);
            
            // Step D: Insert the new player object
            leaderboard.add(newPlayer);
        }
    }

    public List<Player> getTopNPlayers(int n) {
        // stream().limit(n) natively handles scenarios where n > leaderboard.size()
        // .toList() (Java 16+) returns a clean, unmodifiable List
        return leaderboard.stream()
                .limit(n)
                .toList();
    }
}

