package com.gaming.leaderboard;

import jakarta.annotation.PostConstruct;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.TreeSet;

@Service
@RequiredArgsConstructor
public class LeaderboardEngine {

    private final Map<String, Player> playerCache = new HashMap<>();
    private final TreeSet<Player> leaderboard = new TreeSet<>(new PlayerComparator());
    private final PlayerRepository playerRepository;

    @PostConstruct
    public void init() {
        List<Player> savedPlayers = playerRepository.findAll();
        System.out.println("\n🟢 SUCCESS: MongoDB connected! Loaded " + savedPlayers.size() + " players from the database.\n");
        for (Player p : savedPlayers) {
            if (p.getHistory() == null) {
                p.setHistory(new ArrayList<>());
            }
            playerCache.put(p.getPlayerId(), p);
            leaderboard.add(p);
        }
    }

    public void updatePlayerScore(String playerId, int scoreToAdd, boolean isDummy) {
        Player player;
        int previousScore = 0;

        if (playerCache.containsKey(playerId)) {
            player = playerCache.get(playerId);
            leaderboard.remove(player);
            previousScore = player.getScore();
        } else {
            player = new Player();
            player.setPlayerId(playerId);
            player.setScore(0);
            player.setHistory(new ArrayList<>());
            playerCache.put(playerId, player);
        }

        int newScore = previousScore + scoreToAdd;
        player.setScore(newScore);
        // Using currentTimeMillis instead of nanoTime so frontend Date formatting works correctly
        player.setLastUpdatedTimestamp(System.currentTimeMillis());

        ScoreRecord record = new ScoreRecord(previousScore, newScore, System.currentTimeMillis());
        if (player.getHistory() == null) {
            player.setHistory(new ArrayList<>());
        }
        player.getHistory().add(record);

        leaderboard.add(player);

        if (!isDummy) {
            playerRepository.save(player);
        }
    }

    public List<Player> getTopNPlayers(int n) {
        return leaderboard.stream()
                .limit(n)
                .toList();
    }
}
