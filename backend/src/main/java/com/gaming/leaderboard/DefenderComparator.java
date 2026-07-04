package com.gaming.leaderboard;

import java.util.Comparator;

public class DefenderComparator implements Comparator<KabaddiDefender> {
    @Override
    public int compare(KabaddiDefender d1, KabaddiDefender d2) {
        if (d1.getTacklePoints() != d2.getTacklePoints()) {
            return Integer.compare(d2.getTacklePoints(), d1.getTacklePoints());
        }
        if (d1.getSuperTackles() != d2.getSuperTackles()) {
            return Integer.compare(d2.getSuperTackles(), d1.getSuperTackles());
        }
        if (d1.getLastUpdatedTimestamp() != d2.getLastUpdatedTimestamp()) {
            return Long.compare(d1.getLastUpdatedTimestamp(), d2.getLastUpdatedTimestamp());
        }
        return d1.getPlayerId().compareTo(d2.getPlayerId());
    }
}
