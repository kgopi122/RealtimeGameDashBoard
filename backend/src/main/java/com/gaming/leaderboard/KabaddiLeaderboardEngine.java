package com.gaming.leaderboard;

import jakarta.annotation.PostConstruct;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.TreeSet;
import java.util.concurrent.ConcurrentHashMap;

@Service
@RequiredArgsConstructor
public class KabaddiLeaderboardEngine {

    private final KabaddiRaiderRepository raiderRepository;
    private final KabaddiDefenderRepository defenderRepository;

    private final Map<String, Map<String, KabaddiRaider>> raiderCache = new ConcurrentHashMap<>();
    private final Map<String, TreeSet<KabaddiRaider>> raiderLeaderboards = new ConcurrentHashMap<>();

    private final Map<String, Map<String, KabaddiDefender>> defenderCache = new ConcurrentHashMap<>();
    private final Map<String, TreeSet<KabaddiDefender>> defenderLeaderboards = new ConcurrentHashMap<>();

    @PostConstruct
    public void init() {
        List<KabaddiRaider> raiders = raiderRepository.findAll();
        for (KabaddiRaider r : raiders) {
            String key = r.getOrgId() + "_" + r.getFormat();
            raiderCache.computeIfAbsent(key, k -> new ConcurrentHashMap<>()).put(r.getPlayerId(), r);
            raiderLeaderboards.computeIfAbsent(key, k -> new TreeSet<>(new RaiderComparator())).add(r);
        }

        List<KabaddiDefender> defenders = defenderRepository.findAll();
        for (KabaddiDefender d : defenders) {
            String key = d.getOrgId() + "_" + d.getFormat();
            defenderCache.computeIfAbsent(key, k -> new ConcurrentHashMap<>()).put(d.getPlayerId(), d);
            defenderLeaderboards.computeIfAbsent(key, k -> new TreeSet<>(new DefenderComparator())).add(d);
        }
    }

    public void updateRaider(String orgId, String format, String playerId, int raidPointsToAdd, int successfulRaidsToAdd, int totalRaidsToAdd, boolean isDummy) {
        String key = orgId + "_" + format;
        Map<String, KabaddiRaider> cache = raiderCache.computeIfAbsent(key, k -> new ConcurrentHashMap<>());
        TreeSet<KabaddiRaider> leaderboard = raiderLeaderboards.computeIfAbsent(key, k -> new TreeSet<>(new RaiderComparator()));

        KabaddiRaider raider = cache.get(playerId);
        if (raider != null) {
            leaderboard.remove(raider);
        } else {
            raider = new KabaddiRaider();
            raider.setOrgId(orgId);
            raider.setFormat(format);
            raider.setPlayerId(playerId);
        }

        raider.setRaidPoints(raider.getRaidPoints() + raidPointsToAdd);
        raider.setSuccessfulRaids(raider.getSuccessfulRaids() + successfulRaidsToAdd);
        raider.setTotalRaids(raider.getTotalRaids() + totalRaidsToAdd);
        raider.calculateStrikeRate();
        raider.setLastUpdatedTimestamp(System.currentTimeMillis());

        cache.put(playerId, raider);
        leaderboard.add(raider);

        if (!isDummy) {
            raiderRepository.save(raider);
        }
    }

    public void updateDefender(String orgId, String format, String playerId, int tacklePointsToAdd, int successfulTacklesToAdd, int superTacklesToAdd, boolean isDummy) {
        String key = orgId + "_" + format;
        Map<String, KabaddiDefender> cache = defenderCache.computeIfAbsent(key, k -> new ConcurrentHashMap<>());
        TreeSet<KabaddiDefender> leaderboard = defenderLeaderboards.computeIfAbsent(key, k -> new TreeSet<>(new DefenderComparator()));

        KabaddiDefender defender = cache.get(playerId);
        if (defender != null) {
            leaderboard.remove(defender);
        } else {
            defender = new KabaddiDefender();
            defender.setOrgId(orgId);
            defender.setFormat(format);
            defender.setPlayerId(playerId);
        }

        defender.setTacklePoints(defender.getTacklePoints() + tacklePointsToAdd);
        defender.setSuccessfulTackles(defender.getSuccessfulTackles() + successfulTacklesToAdd);
        defender.setSuperTackles(defender.getSuperTackles() + superTacklesToAdd);
        defender.setLastUpdatedTimestamp(System.currentTimeMillis());

        cache.put(playerId, defender);
        leaderboard.add(defender);

        if (!isDummy) {
            defenderRepository.save(defender);
        }
    }

    public List<KabaddiRaider> getTopRaiders(String orgId, String format, int n) {
        String key = orgId + "_" + format;
        TreeSet<KabaddiRaider> leaderboard = raiderLeaderboards.get(key);
        List<KabaddiRaider> top = new ArrayList<>();
        if (leaderboard == null) return top;

        for (KabaddiRaider r : leaderboard) {
            top.add(r);
            if (top.size() >= n) break;
        }
        return top;
    }

    public List<KabaddiDefender> getTopDefenders(String orgId, String format, int n) {
        String key = orgId + "_" + format;
        TreeSet<KabaddiDefender> leaderboard = defenderLeaderboards.get(key);
        List<KabaddiDefender> top = new ArrayList<>();
        if (leaderboard == null) return top;

        for (KabaddiDefender d : leaderboard) {
            top.add(d);
            if (top.size() >= n) break;
        }
        return top;
    }
}
