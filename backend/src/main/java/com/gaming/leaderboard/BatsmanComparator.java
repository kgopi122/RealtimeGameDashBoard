package com.gaming.leaderboard;

import java.util.Comparator;

public class BatsmanComparator implements Comparator<CricketBatsman> {
    @Override
    public int compare(CricketBatsman b1, CricketBatsman b2) {
        // Primary: Sort by runs (Descending - highest runs wins)
        int runsCompare = Integer.compare(b2.getRuns(), b1.getRuns());
        if (runsCompare != 0) return runsCompare;
        
        // Secondary: Break ties using strikeRate (Descending - highest SR wins)
        int srCompare = Double.compare(b2.getStrikeRate(), b1.getStrikeRate());
        if (srCompare != 0) return srCompare;
        
        // Tertiary: Break ties using lastUpdatedTimestamp (Ascending - first to achieve it wins)
        int timeCompare = Long.compare(b1.getLastUpdatedTimestamp(), b2.getLastUpdatedTimestamp());
        if (timeCompare != 0) return timeCompare;
        
        // Final fallback to prevent TreeSet from dropping elements
        return b1.getPlayerId().compareTo(b2.getPlayerId());
    }
}
