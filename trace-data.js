window.TRACE = [
 {
  "id": 1,
  "at": "2026-12-16T17:36:24.281Z",
  "type": "tool_call",
  "tool": "run_sql",
  "args": {
   "sql": "SELECT a.airline_name,\n       COUNT(*) AS scheduled_flights,\n       SUM(f.cancelled) AS cancelled_flights,\n       ROUND(100.0 * SUM(f.cancelled) / COUNT(*), 2) AS cancellation_rate_pct,\n       SUM(f.cancelled = 0 AND f.diverted = 0 AND f.arr_delay < 15) AS on_time_flights,\n       ROUND(100.0 * SUM(f.cancelled = 0 AND f.diverted = 0 AND f.arr_delay < 15) / COUNT(*), 2) AS on_time_rate_pct,\n       ROUND(AVG(CASE WHEN f.cancelled = 0 AND f.diverted = 0 THEN MAX(f.arr_delay, 0) END), 2) AS avg_arrival_delay_min\nFROM (SELECT DISTINCT * FROM flights) f\nJOIN airlines a ON a.airline_code = f.airline_code\nWHERE f.flight_date BETWEEN '2025-11-26' AND '2025-11-30'\nGROUP BY a.airline_name\nHAVING COUNT(*) >= 1000\nORDER BY on_time_rate_pct ASC;\n"
  },
  "ok": true,
  "ms": 257,
  "result": {
   "rows": 14,
   "preview": [
    {
     "airline_name": "Envoy Air",
     "scheduled_flights": 3807,
     "cancelled_flights": 342,
     "cancellation_rate_pct": 8.98,
     "on_time_flights": 2395,
     "on_time_rate_pct": 62.91,
     "avg_arrival_delay_min": 28.27
    },
    {
     "airline_name": "JetBlue Airways",
     "scheduled_flights": 3368,
     "cancelled_flights": 180,
     "cancellation_rate_pct": 5.34,
     "on_time_flights": 2164,
     "on_time_rate_pct": 64.25,
     "avg_arrival_delay_min": 26.8
    },
    {
     "airline_name": "Allegiant Air",
     "scheduled_flights": 2024,
     "cancelled_flights": 34,
     "cancellation_rate_pct": 1.68,
     "on_time_flights": 1321,
     "on_time_rate_pct": 65.27,
     "avg_arrival_delay_min": 29.05
    },
    {
     "airline_name": "American Airlines",
     "scheduled_flights": 12418,
     "cancelled_flights": 262,
     "cancellation_rate_pct": 2.11,
     "on_time_flights": 8243,
     "on_time_rate_pct": 66.38,
     "avg_arrival_delay_min": 29.25
    },
    {
     "airline_name": "SkyWest Airlines",
     "scheduled_flights": 10553,
     "cancelled_flights": 716,
     "cancellation_rate_pct": 6.78,
     "on_time_flights": 7039,
     "on_time_rate_pct": 66.7,
     "avg_arrival_delay_min": 33.6
    }
   ]
  }
 },
 {
  "id": 2,
  "at": "2026-12-16T17:36:24.699Z",
  "type": "tool_call",
  "tool": "run_sql",
  "args": {
   "sql": "SELECT f.origin,\n       ap.name AS airport_name,\n       COUNT(*) AS scheduled_departures,\n       SUM(f.cancelled = 0 AND f.diverted = 0) AS completed_flights,\n       ROUND(100.0 * SUM(f.cancelled = 0 AND f.diverted = 0 AND f.arr_delay < 15) / COUNT(*), 2) AS on_time_rate_pct,\n       ROUND(100.0 * SUM(f.cancelled) / COUNT(*), 2) AS cancellation_rate_pct,\n       ROUND(AVG(CASE WHEN f.cancelled = 0 AND f.diverted = 0 THEN MAX(f.arr_delay, 0) END), 2) AS avg_arrival_delay_min\nFROM (SELECT DISTINCT * FROM flights) f\nLEFT JOIN airports ap ON ap.code = f.origin\nWHERE f.flight_date BETWEEN '2025-11-26' AND '2025-11-30'\nGROUP BY f.origin, ap.name\nHAVING SUM(f.cancelled = 0 AND f.diverted = 0) >= 50\nORDER BY on_time_rate_pct ASC\nLIMIT 10;\n"
  },
  "ok": true,
  "ms": 296,
  "result": {
   "rows": 10,
   "preview": [
    {
     "origin": "SBN",
     "airport_name": "South Bend International Airport",
     "scheduled_departures": 102,
     "completed_flights": 81,
     "on_time_rate_pct": 30.39,
     "cancellation_rate_pct": 19.61,
     "avg_arrival_delay_min": 99.91
    },
    {
     "origin": "MLI",
     "airport_name": "Quad City International Airport",
     "scheduled_departures": 65,
     "completed_flights": 52,
     "on_time_rate_pct": 33.85,
     "cancellation_rate_pct": 20,
     "avg_arrival_delay_min": 47.5
    },
    {
     "origin": "ORD",
     "airport_name": "Chicago O'Hare International Airport",
     "scheduled_departures": 4492,
     "completed_flights": 3659,
     "on_time_rate_pct": 34.22,
     "cancellation_rate_pct": 18.41,
     "avg_arrival_delay_min": 69.6
    },
    {
     "origin": "SYR",
     "airport_name": "Syracuse Hancock International Airport",
     "scheduled_departures": 132,
     "completed_flights": 123,
     "on_time_rate_pct": 39.39,
     "cancellation_rate_pct": 6.06,
     "avg_arrival_delay_min": 49.54
    },
    {
     "origin": "FSD",
     "airport_name": "Sioux Falls Regional Airport",
     "scheduled_departures": 103,
     "completed_flights": 91,
     "on_time_rate_pct": 40.78,
     "cancellation_rate_pct": 11.65,
     "avg_arrival_delay_min": 56.89
    }
   ]
  }
 },
 {
  "id": 3,
  "at": "2026-12-16T17:36:25.069Z",
  "type": "tool_call",
  "tool": "run_sql",
  "args": {
   "sql": "SELECT f.flight_date,\n       COUNT(*) AS scheduled_flights,\n       ROUND(100.0 * SUM(f.cancelled = 0 AND f.diverted = 0 AND f.arr_delay < 15) / COUNT(*), 2) AS on_time_rate_pct,\n       ROUND(100.0 * SUM(f.cancelled) / COUNT(*), 2) AS cancellation_rate_pct,\n       SUM(f.origin = 'ORD') AS ord_scheduled_departures,\n       ROUND(100.0 * SUM(f.origin = 'ORD' AND f.cancelled = 0 AND f.diverted = 0 AND f.arr_delay < 15) / SUM(f.origin = 'ORD'), 2) AS ord_on_time_rate_pct\nFROM (SELECT DISTINCT * FROM flights) f\nWHERE f.flight_date BETWEEN '2025-11-26' AND '2025-11-30'\nGROUP BY f.flight_date\nORDER BY f.flight_date;\n"
  },
  "ok": true,
  "ms": 250,
  "result": {
   "rows": 5,
   "preview": [
    {
     "flight_date": "2025-11-26",
     "scheduled_flights": 20783,
     "on_time_rate_pct": 77.55,
     "cancellation_rate_pct": 0.3,
     "ord_scheduled_departures": 1021,
     "ord_on_time_rate_pct": 27.62
    },
    {
     "flight_date": "2025-11-27",
     "scheduled_flights": 11001,
     "on_time_rate_pct": 92.31,
     "cancellation_rate_pct": 0.15,
     "ord_scheduled_departures": 511,
     "ord_on_time_rate_pct": 90.61
    },
    {
     "flight_date": "2025-11-28",
     "scheduled_flights": 18380,
     "on_time_rate_pct": 84.05,
     "cancellation_rate_pct": 0.34,
     "ord_scheduled_departures": 893,
     "ord_on_time_rate_pct": 80.52
    },
    {
     "flight_date": "2025-11-29",
     "scheduled_flights": 20216,
     "on_time_rate_pct": 61.11,
     "cancellation_rate_pct": 8.37,
     "ord_scheduled_departures": 968,
     "ord_on_time_rate_pct": 1.65
    },
    {
     "flight_date": "2025-11-30",
     "scheduled_flights": 21576,
     "on_time_rate_pct": 50.95,
     "cancellation_rate_pct": 3.85,
     "ord_scheduled_departures": 1099,
     "ord_on_time_rate_pct": 5.19
    }
   ]
  }
 },
 {
  "id": 4,
  "at": "2026-12-16T17:36:42.952Z",
  "type": "tool_call",
  "tool": "run_sql",
  "args": {
   "sql": "SELECT a.airline_name,\n       ROUND(100.0 * SUM(f.flight_date <= '2025-11-28' AND f.cancelled = 0 AND f.diverted = 0 AND f.arr_delay < 15) / SUM(f.flight_date <= '2025-11-28'), 2) AS on_time_nov26_28_pct,\n       ROUND(100.0 * SUM(f.flight_date >= '2025-11-29' AND f.cancelled = 0 AND f.diverted = 0 AND f.arr_delay < 15) / SUM(f.flight_date >= '2025-11-29'), 2) AS on_time_nov29_30_pct,\n       ROUND(100.0 * SUM(f.flight_date <= '2025-11-28' AND f.cancelled = 1) / SUM(f.flight_date <= '2025-11-28'), 2) AS cancel_nov26_28_pct,\n       ROUND(100.0 * SUM(f.flight_date >= '2025-11-29' AND f.cancelled = 1) / SUM(f.flight_date >= '2025-11-29'), 2) AS cancel_nov29_30_pct,\n       ROUND(100.0 * SUM(f.origin = 'ORD' OR f.dest = 'ORD') / COUNT(*), 2) AS pct_flights_touching_ord\nFROM (SELECT DISTINCT * FROM flights) f\nJOIN airlines a ON a.airline_code = f.airline_code\nWHERE f.flight_date BETWEEN '2025-11-26' AND '2025-11-30'\nGROUP BY a.airline_name\nHAVING COUNT(*) >= 1000\nORDER BY on_time_nov26_28_pct ASC;\n"
  },
  "ok": true,
  "ms": 310,
  "result": {
   "rows": 14,
   "preview": [
    {
     "airline_name": "PSA Airlines",
     "on_time_nov26_28_pct": 74.58,
     "on_time_nov29_30_pct": 59.09,
     "cancel_nov26_28_pct": 1.05,
     "cancel_nov29_30_pct": 6.84,
     "pct_flights_touching_ord": 3.79
    },
    {
     "airline_name": "Envoy Air",
     "on_time_nov26_28_pct": 75.59,
     "on_time_nov29_30_pct": 48.27,
     "cancel_nov26_28_pct": 0.78,
     "cancel_nov29_30_pct": 18.45,
     "pct_flights_touching_ord": 34.99
    },
    {
     "airline_name": "American Airlines",
     "on_time_nov26_28_pct": 77.38,
     "on_time_nov29_30_pct": 53.4,
     "cancel_nov26_28_pct": 0.45,
     "cancel_nov29_30_pct": 4.07,
     "pct_flights_touching_ord": 11.02
    },
    {
     "airline_name": "SkyWest Airlines",
     "on_time_nov26_28_pct": 79.26,
     "on_time_nov29_30_pct": 52.2,
     "cancel_nov26_28_pct": 0.8,
     "cancel_nov29_30_pct": 13.7,
     "pct_flights_touching_ord": 18.38
    },
    {
     "airline_name": "JetBlue Airways",
     "on_time_nov26_28_pct": 79.5,
     "on_time_nov29_30_pct": 45.91,
     "cancel_nov26_28_pct": 0,
     "cancel_nov29_30_pct": 11.77,
     "pct_flights_touching_ord": 0.83
    }
   ]
  }
 },
 {
  "id": 5,
  "at": "2026-12-16T17:36:43.109Z",
  "type": "tool_call",
  "tool": "run_sql",
  "args": {
   "sql": "SELECT f.origin,\n       SUM(f.flight_date <= '2025-11-28' AND f.cancelled = 0 AND f.diverted = 0) AS completed_nov26_28,\n       ROUND(100.0 * SUM(f.flight_date <= '2025-11-28' AND f.cancelled = 0 AND f.diverted = 0 AND f.arr_delay < 15) / SUM(f.flight_date <= '2025-11-28'), 2) AS on_time_nov26_28_pct,\n       ROUND(100.0 * SUM(f.flight_date >= '2025-11-29' AND f.cancelled = 0 AND f.diverted = 0 AND f.arr_delay < 15) / SUM(f.flight_date >= '2025-11-29'), 2) AS on_time_nov29_30_pct\nFROM (SELECT DISTINCT * FROM flights) f\nWHERE f.flight_date BETWEEN '2025-11-26' AND '2025-11-30'\n  AND f.origin IN ('SBN','MLI','ORD','SYR','FSD','GRB','DSM','FAR','MKE','CID')\nGROUP BY f.origin\nORDER BY on_time_nov26_28_pct ASC;\n"
  },
  "ok": true,
  "ms": 33,
  "result": {
   "rows": 10,
   "preview": [
    {
     "origin": "SBN",
     "completed_nov26_28": 52,
     "on_time_nov26_28_pct": 49.06,
     "on_time_nov29_30_pct": 10.2
    },
    {
     "origin": "FAR",
     "completed_nov26_28": 40,
     "on_time_nov26_28_pct": 58.54,
     "on_time_nov29_30_pct": 27.03
    },
    {
     "origin": "FSD",
     "completed_nov26_28": 56,
     "on_time_nov26_28_pct": 59.65,
     "on_time_nov29_30_pct": 17.39
    },
    {
     "origin": "ORD",
     "completed_nov26_28": 2396,
     "on_time_nov26_28_pct": 60.37,
     "on_time_nov29_30_pct": 3.53
    },
    {
     "origin": "SYR",
     "completed_nov26_28": 68,
     "on_time_nov26_28_pct": 60.87,
     "on_time_nov29_30_pct": 15.87
    }
   ]
  }
 },
 {
  "id": 6,
  "at": "2026-12-16T17:36:57.085Z",
  "type": "tool_call",
  "tool": "run_sql",
  "args": {
   "sql": "SELECT CASE WHEN flight_date >= '2025-11-29' THEN 'Nov 29-30' ELSE 'Nov 26-28' END AS period,\n       cancellation_reason,\n       COUNT(*) AS cancelled_flights\nFROM (SELECT DISTINCT * FROM flights)\nWHERE flight_date BETWEEN '2025-11-26' AND '2025-11-30'\n  AND cancelled = 1\nGROUP BY period, cancellation_reason\nORDER BY period, cancelled_flights DESC;\n"
  },
  "ok": true,
  "ms": 16,
  "result": {
   "rows": 6,
   "preview": [
    {
     "period": "Nov 26-28",
     "cancellation_reason": "Weather",
     "cancelled_flights": 92
    },
    {
     "period": "Nov 26-28",
     "cancellation_reason": "Carrier",
     "cancelled_flights": 36
    },
    {
     "period": "Nov 26-28",
     "cancellation_reason": "National Air System",
     "cancelled_flights": 13
    },
    {
     "period": "Nov 29-30",
     "cancellation_reason": "Weather",
     "cancelled_flights": 2106
    },
    {
     "period": "Nov 29-30",
     "cancellation_reason": "Carrier",
     "cancelled_flights": 310
    }
   ]
  }
 },
 {
  "id": 7,
  "at": "2026-12-16T17:37:51.949Z",
  "type": "tool_call",
  "tool": "run_sql",
  "args": {
   "sql": "SELECT code, city, state FROM airports WHERE code IN ('SBN','MLI','ORD','SYR','FSD','GRB','DSM','FAR','MKE','CID') ORDER BY code"
  },
  "ok": true,
  "ms": 2,
  "result": {
   "rows": 10,
   "preview": [
    {
     "code": "CID",
     "city": "Cedar Rapids/Iowa City, IA",
     "state": "IA"
    },
    {
     "code": "DSM",
     "city": "Des Moines, IA",
     "state": "IA"
    },
    {
     "code": "FAR",
     "city": "Fargo, ND",
     "state": "ND"
    },
    {
     "code": "FSD",
     "city": "Sioux Falls, SD",
     "state": "SD"
    },
    {
     "code": "GRB",
     "city": "Green Bay, WI",
     "state": "WI"
    }
   ]
  }
 },
 {
  "id": 8,
  "at": "2026-12-16T17:37:55.212Z",
  "type": "report",
  "tool": "save_report",
  "ok": true,
  "title": "Which airlines and airports should we warn students about before they book flights home for winter break?",
  "body": "# Which airlines and airports to warn students about before booking winter-break flights\n\n**Warn about Chicago O’Hare (ORD) and Envoy Air.** Over Thanksgiving 2025 (Nov 26–30), only 34.22% of ORD’s 4,492 scheduled departures arrived on time, and 18.41% were cancelled. Envoy Air had the lowest on-time rate of the 14 airlines (62.91%) and the highest cancellation rate (8.98%, 342 of 3,807 scheduled flights). For a student, a trip that departs from O’Hare or is booked on Envoy needs extra connection time and a backup plan.\n\n## What five days can and cannot show\n- One weather event drives most of these numbers. On Nov 29–30, 2,106 flights were cancelled for weather, compared with 92 on Nov 26–28. The on-time rate for all flights fell from 92.31% on Nov 27 to 50.95% on Nov 30.\n- So this shows who held up worst in one Midwest storm over Thanksgiving. It does not show how an airline or airport does in a normal week, or what will happen over winter break. Treat it as “plan extra time here”, not “avoid”.\n- A firmer call needs more weeks of data, ideally last year’s winter break.\n\n## Airports\nDeparting airports with at least 50 completed flights, worst 10 by on-time rate.\n\n| Airport | Scheduled departures | On-time rate | Cancellation rate | Avg arrival delay (min) |\n|---|---|---|---|---|\n| SBN South Bend | 102 | 30.39% | 19.61% | 99.91 |\n| MLI Quad City | 65 | 33.85% | 20.00% | 47.50 |\n| ORD Chicago O’Hare | 4,492 | 34.22% | 18.41% | 69.60 |\n| SYR Syracuse | 132 | 39.39% | 6.06% | 49.54 |\n| FSD Sioux Falls | 103 | 40.78% | 11.65% | 56.89 |\n| GRB Green Bay | 66 | 40.91% | 21.21% | 50.12 |\n| DSM Des Moines | 208 | 42.31% | 22.60% | 74.39 |\n| FAR Fargo | 78 | 43.59% | 11.54% | 41.37 |\n| MKE Milwaukee | 359 | 44.29% | 10.31% | 50.80 |\n| CID Cedar Rapids | 106 | 45.28% | 20.75% | 59.83 |\n\n- **ORD is the one to name.** It is the busiest airport in the data, and it was struggling before the storm too: 27.62% on time on Nov 26, when all flights were 77.55% on time. It was 60.37% on time over Nov 26–28 and 3.53% over Nov 29–30.\n- The other nine are small airports, all in the Midwest except Syracuse. Each has 52 to 321 completed flights, and most of their bad numbers come from Nov 29–30, so one storm decides their rank. The fair warning for them is winter-weather risk: check the forecast and leave extra time.\n\n## Airlines\nAll 14 airlines (each had at least 1,000 scheduled flights), worst to best by on-time rate.\n\n| Airline | Scheduled | Cancelled | Cancellation rate | On-time rate | Avg arrival delay (min) |\n|---|---|---|---|---|---|\n| Envoy Air | 3,807 | 342 | 8.98% | 62.91% | 28.27 |\n| JetBlue Airways | 3,368 | 180 | 5.34% | 64.25% | 26.80 |\n| Allegiant Air | 2,024 | 34 | 1.68% | 65.27% | 29.05 |\n| American Airlines | 12,418 | 262 | 2.11% | 66.38% | 29.25 |\n| SkyWest Airlines | 10,553 | 716 | 6.78% | 66.70% | 33.60 |\n| PSA Airlines | 3,060 | 116 | 3.79% | 67.25% | 30.61 |\n| Republic Airways | 4,375 | 221 | 5.05% | 68.46% | 23.02 |\n| Spirit Airlines | 2,029 | 62 | 3.06% | 69.74% | 21.64 |\n| United Airlines | 10,600 | 264 | 2.49% | 70.14% | 28.07 |\n| Frontier Airlines | 3,324 | 72 | 2.17% | 71.51% | 22.26 |\n| Southwest Airlines | 19,076 | 310 | 1.63% | 73.39% | 15.17 |\n| Hawaiian Airlines | 1,079 | 2 | 0.19% | 77.29% | 12.33 |\n| Delta Air Lines | 13,062 | 46 | 0.35% | 78.57% | 16.39 |\n| Alaska Airlines | 3,181 | 38 | 1.19% | 79.57% | 11.15 |\n\n- **Envoy Air is worst on both measures, partly because of where it flies.** 34.99% of its flights depart from or arrive at ORD, and its cancellation rate went from 0.78% on Nov 26–28 to 18.45% on Nov 29–30. SkyWest, second-worst for cancellations, shows the same pattern (18.38% of flights touch ORD; 0.80% cancelled on Nov 26–28, 13.70% on Nov 29–30).\n- Before the storm the airlines were closer together: on Nov 26–28 on-time rates ran from 74.58% (PSA Airlines) to 89.72% (Delta). Envoy was still second-worst at 75.59%.\n- Delta was the most on time before the storm (89.72%), and Alaska held up best during it (74.27% on Nov 29–30). Both had low cancellation rates overall (0.35% and 1.19%).\n\n## Definitions used (team playbook)\n- Duplicate rows removed (`SELECT DISTINCT * FROM flights`). Cancelled and diverted flights stay in every count.\n- **On-time rate:** completed flights (not cancelled, not diverted) arriving less than 15 minutes late, divided by all scheduled flights.\n- **Cancellation rate:** cancelled flights divided by scheduled flights. Airlines are compared only with at least 1,000 scheduled flights.\n- **Average arrival delay:** average over completed flights, with early arrivals counted as 0 minutes.\n- **Airports** are ranked by departures (`origin`), and only when they have at least 50 completed flights.\n\n## SQL\n\n### report_airlines\n```sql\nSELECT a.airline_name,\n       COUNT(*) AS scheduled_flights,\n       SUM(f.cancelled) AS cancelled_flights,\n       ROUND(100.0 * SUM(f.cancelled) / COUNT(*), 2) AS cancellation_rate_pct,\n       SUM(f.cancelled = 0 AND f.diverted = 0 AND f.arr_delay < 15) AS on_time_flights,\n       ROUND(100.0 * SUM(f.cancelled = 0 AND f.diverted = 0 AND f.arr_delay < 15) / COUNT(*), 2) AS on_time_rate_pct,\n       ROUND(AVG(CASE WHEN f.cancelled = 0 AND f.diverted = 0 THEN MAX(f.arr_delay, 0) END), 2) AS avg_arrival_delay_min\nFROM (SELECT DISTINCT * FROM flights) f\nJOIN airlines a ON a.airline_code = f.airline_code\nWHERE f.flight_date BETWEEN '2025-11-26' AND '2025-11-30'\nGROUP BY a.airline_name\nHAVING COUNT(*) >= 1000\nORDER BY on_time_rate_pct ASC;\n```\n\n### report_airports\n```sql\nSELECT f.origin,\n       ap.name AS airport_name,\n       COUNT(*) AS scheduled_departures,\n       SUM(f.cancelled = 0 AND f.diverted = 0) AS completed_flights,\n       ROUND(100.0 * SUM(f.cancelled = 0 AND f.diverted = 0 AND f.arr_delay < 15) / COUNT(*), 2) AS on_time_rate_pct,\n       ROUND(100.0 * SUM(f.cancelled) / COUNT(*), 2) AS cancellation_rate_pct,\n       ROUND(AVG(CASE WHEN f.cancelled = 0 AND f.diverted = 0 THEN MAX(f.arr_delay, 0) END), 2) AS avg_arrival_delay_min\nFROM (SELECT DISTINCT * FROM flights) f\nLEFT JOIN airports ap ON ap.code = f.origin\nWHERE f.flight_date BETWEEN '2025-11-26' AND '2025-11-30'\nGROUP BY f.origin, ap.name\nHAVING SUM(f.cancelled = 0 AND f.diverted = 0) >= 50\nORDER BY on_time_rate_pct ASC\nLIMIT 10;\n```\n\n### report_daily\n```sql\nSELECT f.flight_date,\n       COUNT(*) AS scheduled_flights,\n       ROUND(100.0 * SUM(f.cancelled = 0 AND f.diverted = 0 AND f.arr_delay < 15) / COUNT(*), 2) AS on_time_rate_pct,\n       ROUND(100.0 * SUM(f.cancelled) / COUNT(*), 2) AS cancellation_rate_pct,\n       SUM(f.origin = 'ORD') AS ord_scheduled_departures,\n       ROUND(100.0 * SUM(f.origin = 'ORD' AND f.cancelled = 0 AND f.diverted = 0 AND f.arr_delay < 15) / SUM(f.origin = 'ORD'), 2) AS ord_on_time_rate_pct\nFROM (SELECT DISTINCT * FROM flights) f\nWHERE f.flight_date BETWEEN '2025-11-26' AND '2025-11-30'\nGROUP BY f.flight_date\nORDER BY f.flight_date;\n```\n\n### report_airlines_split\n```sql\nSELECT a.airline_name,\n       ROUND(100.0 * SUM(f.flight_date <= '2025-11-28' AND f.cancelled = 0 AND f.diverted = 0 AND f.arr_delay < 15) / SUM(f.flight_date <= '2025-11-28'), 2) AS on_time_nov26_28_pct,\n       ROUND(100.0 * SUM(f.flight_date >= '2025-11-29' AND f.cancelled = 0 AND f.diverted = 0 AND f.arr_delay < 15) / SUM(f.flight_date >= '2025-11-29'), 2) AS on_time_nov29_30_pct,\n       ROUND(100.0 * SUM(f.flight_date <= '2025-11-28' AND f.cancelled = 1) / SUM(f.flight_date <= '2025-11-28'), 2) AS cancel_nov26_28_pct,\n       ROUND(100.0 * SUM(f.flight_date >= '2025-11-29' AND f.cancelled = 1) / SUM(f.flight_date >= '2025-11-29'), 2) AS cancel_nov29_30_pct,\n       ROUND(100.0 * SUM(f.origin = 'ORD' OR f.dest = 'ORD') / COUNT(*), 2) AS pct_flights_touching_ord\nFROM (SELECT DISTINCT * FROM flights) f\nJOIN airlines a ON a.airline_code = f.airline_code\nWHERE f.flight_date BETWEEN '2025-11-26' AND '2025-11-30'\nGROUP BY a.airline_name\nHAVING COUNT(*) >= 1000\nORDER BY on_time_nov26_28_pct ASC;\n```\n\n### report_airports_split\n```sql\nSELECT f.origin,\n       SUM(f.flight_date <= '2025-11-28' AND f.cancelled = 0 AND f.diverted = 0) AS completed_nov26_28,\n       ROUND(100.0 * SUM(f.flight_date <= '2025-11-28' AND f.cancelled = 0 AND f.diverted = 0 AND f.arr_delay < 15) / SUM(f.flight_date <= '2025-11-28'), 2) AS on_time_nov26_28_pct,\n       ROUND(100.0 * SUM(f.flight_date >= '2025-11-29' AND f.cancelled = 0 AND f.diverted = 0 AND f.arr_delay < 15) / SUM(f.flight_date >= '2025-11-29'), 2) AS on_time_nov29_30_pct\nFROM (SELECT DISTINCT * FROM flights) f\nWHERE f.flight_date BETWEEN '2025-11-26' AND '2025-11-30'\n  AND f.origin IN ('SBN','MLI','ORD','SYR','FSD','GRB','DSM','FAR','MKE','CID')\nGROUP BY f.origin\nORDER BY on_time_nov26_28_pct ASC;\n```\n\n### report_cancel_reasons\n```sql\nSELECT CASE WHEN flight_date >= '2025-11-29' THEN 'Nov 29-30' ELSE 'Nov 26-28' END AS period,\n       cancellation_reason,\n       COUNT(*) AS cancelled_flights\nFROM (SELECT DISTINCT * FROM flights)\nWHERE flight_date BETWEEN '2025-11-26' AND '2025-11-30'\n  AND cancelled = 1\nGROUP BY period, cancellation_reason\nORDER BY period, cancelled_flights DESC;\n```\n",
  "chart": {
   "title": "On-time rate by airline, Nov 26–30, 2025",
   "unit": "%",
   "labels": [
    "Envoy Air",
    "JetBlue Airways",
    "Allegiant Air",
    "American Airlines",
    "SkyWest Airlines",
    "PSA Airlines",
    "Republic Airways",
    "Spirit Airlines",
    "United Airlines",
    "Frontier Airlines",
    "Southwest Airlines",
    "Hawaiian Airlines",
    "Delta Air Lines",
    "Alaska Airlines"
   ],
   "values": [
    62.91,
    64.25,
    65.27,
    66.38,
    66.7,
    67.25,
    68.46,
    69.74,
    70.14,
    71.51,
    73.39,
    77.29,
    78.57,
    79.57
   ]
  }
 }
];
