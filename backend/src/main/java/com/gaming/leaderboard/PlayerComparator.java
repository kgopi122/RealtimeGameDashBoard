package com.gaming.leaderboard;

import java.util.Comparator;

public class PlayerComparator implements Comparator<Player> {
    
    @Override
    public int compare(Player p1, Player p2) {
        // Primary sort: Score in descending order (highest score first)
        int scoreComparison = Integer.compare(p2.getScore(), p1.getScore());
        if (scoreComparison != 0) {
            return scoreComparison;
        }
        
        // Secondary sort: Tie-breaker using timestamp in ascending order (earliest time first)
        int timeComparison = Long.compare(p1.getLastUpdatedTimestamp(), p2.getLastUpdatedTimestamp());
        if (timeComparison != 0) {
            return timeComparison;
        }
        
        // Final deterministic tie-breaker to prevent TreeSet from dropping players 
        // with identical scores and nanosecond timestamps.
        return p1.getPlayerId().compareTo(p2.getPlayerId());
    }
}

