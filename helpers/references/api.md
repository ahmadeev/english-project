# API Contract

## Overview

- Base URL: `/api`
- Data format: `application/json`
- Auth: not implemented in MVP
- Access model: role-aware UI is stubbed through viewer context endpoints, not through real authentication
- Default visible time range: last 7 days
- MSW handlers must mirror this contract exactly

## Common Query Parameters

### Time range

All analytics endpoints accept one of the following shapes:

```json
{
  "timePreset": "last7Days"
}
```

or

```json
{
  "timePreset": "custom",
  "from": "2026-04-15",
  "to": "2026-04-21"
}
```

### Shared filters

- `teamId`: optional string
- `memberId`: optional string

If `teamId` or `memberId` is omitted, the endpoint returns aggregated data for all visible entities.

## Error Shape

All non-2xx responses return:

```json
{
  "error": {
    "code": "DUPLICATE_REPORT",
    "message": "A similar issue has already been reported for this member today."
  }
}
```

## Viewer Context

### `GET /api/viewer/context`

Returns the current stubbed viewer role and access scope.

Response:

```json
{
  "role": "team_lead",
  "available_roles": [
    "engineering_manager",
    "team_lead",
    "team_member"
  ],
  "accessible_team_ids": ["team-03", "team-08"],
  "restricted_actions": ["export_json"],
  "access_notice": "Role-based access is stubbed for MVP."
}
```

### `PATCH /api/viewer/context`

Changes the stubbed viewer role for UI preview.

Request:

```json
{
  "role": "engineering_manager"
}
```

Response: same as `GET /api/viewer/context`

## Filter Options

### `GET /api/teams/options`

Response:

```json
{
  "teams": [
    {
      "id": "team-03",
      "name": "Northstar Platform",
      "short_code": "NP"
    }
  ]
}
```

### `GET /api/members/options?teamId=team-03`

If `teamId` is omitted, returns members across all visible teams.

Response:

```json
{
  "members": [
    {
      "id": "member-0301",
      "team_id": "team-03",
      "name": "Maya Chen",
      "role": "Senior Engineer"
    }
  ]
}
```

## Dashboard Analytics

### `GET /api/dashboard/summary`

Query:

- `timePreset`
- `from`
- `to`
- `teamId`
- `memberId`

Response:

```json
{
  "total_pull_requests": 148,
  "average_review_time_hours": 6.4,
  "average_pull_request_size": 312,
  "commit_frequency_per_day": 21.3,
  "signal_label": "Healthy review throughput",
  "trend_delta_percent": 12
}
```

### `GET /api/dashboard/activity`

Response:

```json
{
  "points": [
    {
      "date": "2026-04-15",
      "label": "Tue",
      "pull_requests": 18,
      "merges": 12,
      "commits": 36
    }
  ]
}
```

### `GET /api/dashboard/pr-size-distribution`

Response:

```json
{
  "buckets": [
    {
      "label": "0-99",
      "range_start": 0,
      "range_end": 99,
      "count": 12
    }
  ]
}
```

### `GET /api/dashboard/commit-heatmap`

Response:

```json
{
  "cells": [
    {
      "day_label": "Tue",
      "slot_label": "09:00",
      "count": 4,
      "intensity": 0.5
    }
  ]
}
```

## Teams

### `GET /api/teams`

Query:

- `timePreset`
- `from`
- `to`
- `teamId`
- `search`
- `sortBy`
- `sortOrder`
- `page`
- `pageSize`

Response:

```json
{
  "items": [
    {
      "id": "team-03",
      "name": "Northstar Platform",
      "avatar": "NP",
      "lead_name": "Iris Hale",
      "member_count": 6,
      "average_velocity": 31.8,
      "completion_rate": 0.91,
      "cycle_time_hours": 17.4,
      "alert_level": "good"
    }
  ],
  "page": 1,
  "page_size": 10,
  "total": 56
}
```

### `GET /api/teams/:teamId`

Query:

- `timePreset`
- `from`
- `to`

Response:

```json
{
  "id": "team-03",
  "name": "Northstar Platform",
  "avatar": "NP",
  "lead_name": "Iris Hale",
  "member_count": 6,
  "average_velocity": 31.8,
  "completion_rate": 0.91,
  "cycle_time_hours": 17.4,
  "review_health": "steady",
  "focus_note": "Review flow is stable, but late-week PR size grows."
}
```

## Members

### `GET /api/teams/:teamId/members`

Query:

- `timePreset`
- `from`
- `to`
- `memberId`
- `sortBy`
- `sortOrder`

Response:

```json
{
  "items": [
    {
      "id": "member-0301",
      "name": "Maya Chen",
      "avatar": "MC",
      "role": "Senior Engineer",
      "review_load": 14,
      "average_review_time_hours": 5.8,
      "average_pull_request_size": 221,
      "commit_frequency_per_day": 3.7,
      "issue_risk": "steady",
      "streak_label": "5 day shipping streak"
    }
  ]
}
```

## Report Issue

### `POST /api/issues/reports`

Request:

```json
{
  "teamId": "team-03",
  "memberId": "member-0301",
  "category": "review_delay",
  "description": "Review turnaround slowed down noticeably this week.",
  "anonymous": true
}
```

Successful response:

```json
{
  "report_id": "report-20260421-001",
  "status": "created",
  "submitted_at": "2026-04-21T11:00:00.000Z"
}
```

Validation and duplicate errors use the common error shape.

## Export

### `POST /api/exports/json`

Request:

```json
{
  "teamIds": ["team-03", "team-08"],
  "timeRange": {
    "timePreset": "last7Days",
    "from": "2026-04-15",
    "to": "2026-04-21"
  }
}
```

Response:

```json
{
  "export_id": "export-20260421-001",
  "status": "ready",
  "download_url": "/downloads/export-20260421-001.json",
  "created_at": "2026-04-21T11:05:00.000Z",
  "scope_label": "2 teams · last 7 days"
}
```

### `GET /api/exports/history`

Query:

- `days` default `7`

Response:

```json
{
  "items": [
    {
      "export_id": "export-20260420-004",
      "status": "ready",
      "download_url": "/downloads/export-20260420-004.json",
      "created_at": "2026-04-20T15:40:00.000Z",
      "scope_label": "Northstar Platform · last 7 days"
    }
  ]
}
```

### `GET /api/teams/export.csv`

Query:

- `timePreset`
- `from`
- `to`
- `search`
- `sortBy`
- `sortOrder`

Response:

```json
{
  "download_url": "/downloads/teams-20260421.csv",
  "file_name": "teams-20260421.csv",
  "generated_at": "2026-04-21T11:08:00.000Z"
}
```

## Notes

- Real authentication is intentionally out of scope for MVP.
- Role switching exists only to preview restricted UI states.
- Team-scoped visibility is driven by viewer context.
- The default analytical window in the UI is one week.
