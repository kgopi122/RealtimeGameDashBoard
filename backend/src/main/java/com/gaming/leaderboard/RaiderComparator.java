package com.gaming.leaderboard;

import java.util.Comparator;

public class RaiderComparator implements Comparator<KabaddiRaider> {
    @Override
    public int compare(KabaddiRaider r1, KabaddiRaider r2) {
        if (r1.getRaidPoints() != r2.getRaidPoints()) {
            return Integer.compare(r2.getRaidPoints(), r1.getRaidPoints());
        }
        if (Double.compare(r1.getRaidStrikeRate(), r2.getRaidStrikeRate()) != 0) {
            return Double.compare(r2.getRaidStrikeRate(), r1.getRaidStrikeRate());
        }
        if (r1.getLastUpdatedTimestamp() != r2.getLastUpdatedTimestamp()) {
            return Long.compare(r1.getLastUpdatedTimestamp(), r2.getLastUpdatedTimestamp());
        }
        return r1.getPlayerId().compareTo(r2.getPlayerId());
    }
}
