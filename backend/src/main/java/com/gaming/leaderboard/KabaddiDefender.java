package com.gaming.leaderboard;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Document(collection = "kabaddi_defenders")
public class KabaddiDefender {
    @Id
    private String id;
    private String orgId;
    private String format;
    private String playerId;
    private int tacklePoints;
    private int successfulTackles;
    private int superTackles;
    private long lastUpdatedTimestamp;
}
