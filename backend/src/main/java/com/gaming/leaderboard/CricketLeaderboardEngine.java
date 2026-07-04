package com.gaming.leaderboard;

import jakarta.annotation.PostConstruct;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.TreeSet;

@Service
@RequiredArgsConstructor
public class CricketLeaderboardEngine {

    private final CricketBatsmanRepository batsmanRepository;
    private final CricketBowlerRepository bowlerRepository;

    // Caches for Batsmen
    // Key: {orgId}_{format} -> (PlayerId -> Object)
    private final Map<String, Map<String, CricketBatsman>> batsmanCache = new HashMap<>();
    private final Map<String, TreeSet<CricketBatsman>> batsmanLeaderboards = new HashMap<>();

    // Caches for Bowlers
    private final Map<String, Map<String, CricketBowler>> bowlerCache = new HashMap<>();
    private final Map<String, TreeSet<CricketBowler>> bowlerLeaderboards = new HashMap<>();

    @PostConstruct
    public void init() {
        // Load existing batsmen
        List<CricketBatsman> savedBatsmen = batsmanRepository.findAll();
        for (CricketBatsman b : savedBatsmen) {
            String key = b.getOrgId() + "_" + b.getFormat();
            batsmanCache.computeIfAbsent(key, k -> new HashMap<>()).put(b.getPlayerId(), b);
            batsmanLeaderboards.computeIfAbsent(key, k -> new TreeSet<>(new BatsmanComparator())).add(b);
        }

        // Load existing bowlers
        List<CricketBowler> savedBowlers = bowlerRepository.findAll();
        for (CricketBowler b : savedBowlers) {
            String key = b.getOrgId() + "_" + b.getFormat();
            bowlerCache.computeIfAbsent(key, k -> new HashMap<>()).put(b.getPlayerId(), b);
            bowlerLeaderboards.computeIfAbsent(key, k -> new TreeSet<>(new BowlerComparator())).add(b);
        }
        
        System.out.println("🟢 SUCCESS: Multi-Tenant Cricket Leaderboard Initialized! Loaded " 
                + savedBatsmen.size() + " Batsmen and " + savedBowlers.size() + " Bowlers.");
    }

    public void updateBatsman(String orgId, String format, String playerId, int runsToAdd, int ballsFacedToAdd, boolean isDummy) {
        String key = orgId + "_" + format;
        
        Map<String, CricketBatsman> cache = batsmanCache.computeIfAbsent(key, k -> new HashMap<>());
        TreeSet<CricketBatsman> leaderboard = batsmanLeaderboards.computeIfAbsent(key, k -> new TreeSet<>(new BatsmanComparator()));
        
        CricketBatsman batsman;
        
        if (cache.containsKey(playerId)) {
            batsman = cache.get(playerId);
            leaderboard.remove(batsman);
            batsman.setRuns(batsman.getRuns() + runsToAdd);
            batsman.setBallsFaced(batsman.getBallsFaced() + ballsFacedToAdd);
        } else {
            batsman = new CricketBatsman();
            batsman.setOrgId(orgId);
            batsman.setFormat(format);
            batsman.setPlayerId(playerId);
            batsman.setRuns(runsToAdd);
            batsman.setBallsFaced(ballsFacedToAdd);
            cache.put(playerId, batsman);
        }
        
        batsman.calculateStrikeRate();
        batsman.setLastUpdatedTimestamp(System.currentTimeMillis());
        
        leaderboard.add(batsman);
        
        if (!isDummy) {
            batsmanRepository.save(batsman);
        }
    }

    public void updateBowler(String orgId, String format, String playerId, int wicketsToAdd, int runsConcededToAdd, int ballsDeliveredToAdd, boolean isDummy) {
        String key = orgId + "_" + format;
        
        Map<String, CricketBowler> cache = bowlerCache.computeIfAbsent(key, k -> new HashMap<>());
        TreeSet<CricketBowler> leaderboard = bowlerLeaderboards.computeIfAbsent(key, k -> new TreeSet<>(new BowlerComparator()));
        
        CricketBowler bowler;
        
        if (cache.containsKey(playerId)) {
            bowler = cache.get(playerId);
            leaderboard.remove(bowler);
            bowler.setWickets(bowler.getWickets() + wicketsToAdd);
            bowler.setRunsConceded(bowler.getRunsConceded() + runsConcededToAdd);
            bowler.setBallsDelivered(bowler.getBallsDelivered() + ballsDeliveredToAdd);
        } else {
            bowler = new CricketBowler();
            bowler.setOrgId(orgId);
            bowler.setFormat(format);
            bowler.setPlayerId(playerId);
            bowler.setWickets(wicketsToAdd);
            bowler.setRunsConceded(runsConcededToAdd);
            bowler.setBallsDelivered(ballsDeliveredToAdd);
            cache.put(playerId, bowler);
        }
        
        bowler.calculateEconomy();
        bowler.setLastUpdatedTimestamp(System.currentTimeMillis());
        
        leaderboard.add(bowler);
        
        if (!isDummy) {
            bowlerRepository.save(bowler);
        }
    }

    public List<CricketBatsman> getTopBatsmen(String orgId, String format, int n) {
        String key = orgId + "_" + format;
        TreeSet<CricketBatsman> leaderboard = batsmanLeaderboards.get(key);
        if (leaderboard == null) {
            return List.of();
        }
        return leaderboard.stream().limit(n).toList();
    }

    public List<CricketBowler> getTopBowlers(String orgId, String format, int n) {
        String key = orgId + "_" + format;
        TreeSet<CricketBowler> leaderboard = bowlerLeaderboards.get(key);
        if (leaderboard == null) {
            return List.of();
        }
        return leaderboard.stream().limit(n).toList();
    }
}
