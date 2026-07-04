package com.gaming.leaderboard;

import java.util.Comparator;

public class BowlerComparator implements Comparator<CricketBowler> {
    @Override
    public int compare(CricketBowler b1, CricketBowler b2) {
        // Primary: Sort by wickets (Descending - most wickets wins)
        int wicketsCompare = Integer.compare(b2.getWickets(), b1.getWickets());
        if (wicketsCompare != 0) return wicketsCompare;
        
        // Secondary: Break ties using economy (Ascending - LOWER economy wins)
        int ecoCompare = Double.compare(b1.getEconomy(), b2.getEconomy());
        if (ecoCompare != 0) return ecoCompare;
        
        // Tertiary: Break ties using lastUpdatedTimestamp (Ascending)
        int timeCompare = Long.compare(b1.getLastUpdatedTimestamp(), b2.getLastUpdatedTimestamp());
        if (timeCompare != 0) return timeCompare;
        
        // Final fallback
        return b1.getPlayerId().compareTo(b2.getPlayerId());
    }
}
