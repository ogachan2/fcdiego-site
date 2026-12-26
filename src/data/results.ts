import type { ClubTeam } from "./club-teams";

export type ClubResult = {
  competition: string;
  stage?: string;
  placing: string;
  team: ClubTeam;
};

type YearBlock = { year: number; items: ClubResult[] };

export const results: YearBlock[] = [
  {
    "year": 2026,
    "items": [
      {
        "competition": "全国国公立大学同好会サッカー選手権大会",
        "placing": "優勝",
        "team": "elan"
      }
    ]
  },
  {
    "year": 2025,
    "items": [
      {
        "competition": "全国大学同好会サッカー選手権大会",
        "stage": "九州予選",
        "placing": "準優勝",
        "team": "elan"
      },
      {
        "competition": "全国大学同好会サッカー選手権大会",
        "stage": "全国大会",
        "placing": "10位",
        "team": "elan"
      }
    ]
  },
  {
    "year": 2024,
    "items": [
      {
        "competition": "全国大学同好会サッカー選手権大会",
        "stage": "九州予選",
        "placing": "準優勝",
        "team": "elan"
      },
      {
        "competition": "全国大学同好会サッカー選手権大会",
        "stage": "全国大会",
        "placing": "11位",
        "team": "elan"
      }
    ]
  },
  {
    "year": 2023,
    "items": [
      {
        "competition": "ロイスタ春季リーグ",
        "placing": "優勝",
        "team": "elan"
      },
      {
        "competition": "全国大学同好会サッカー選手権大会",
        "stage": "九州予選",
        "placing": "3位",
        "team": "elan"
      },
      {
        "competition": "全国大学同好会サッカー選手権大会",
        "stage": "全国大会",
        "placing": "ベスト8",
        "team": "elan"
      },
      {
        "competition": "福岡市長杯",
        "placing": "準優勝",
        "team": "elan"
      }
    ]
  },
  {
    "year": 2022,
    "items": [
      {
        "competition": "ロイスタ春季リーグ",
        "placing": "優勝",
        "team": "elan"
      },
      {
        "competition": "全国大学同好会サッカー選手権大会",
        "stage": "九州予選",
        "placing": "優勝",
        "team": "elan"
      },
      {
        "competition": "全国大学同好会サッカー選手権大会",
        "stage": "全国大会",
        "placing": "9位",
        "team": "elan"
      }
    ]
  },
  {
    "year": 2021,
    "items": [
      {
        "competition": "ロイスタ春季リーグ",
        "placing": "優勝",
        "team": "elan"
      },
      {
        "competition": "福岡県社会人サッカーリーグ1部",
        "stage": "順位決定トーナメント",
        "placing": "準優勝",
        "team": "elan"
      },
      {
        "competition": "福岡県知事杯",
        "placing": "ベスト4",
        "team": "elan"
      },
      {
        "competition": "福岡市長杯",
        "placing": "ベスト4",
        "team": "masters"
      },
      {
        "competition": "全国大学同好会サッカー選手権大会",
        "stage": "九州予選",
        "placing": "3位",
        "team": "elan"
      },
      {
        "competition": "全国大学同好会サッカー選手権大会",
        "stage": "全国大会",
        "placing": "5位",
        "team": "elan"
      }
    ]
  },
  {
    "year": 2020,
    "items": [
      {
        "competition": "ロイスタ春季リーグ",
        "placing": "優勝",
        "team": "elan"
      }
    ]
  },
  {
    "year": 2019,
    "items": [
      {
        "competition": "ロイスタ春季リーグ",
        "placing": "優勝",
        "team": "elan"
      },
      {
        "competition": "福岡市社会人リーグ1部",
        "placing": "優勝",
        "team": "masters"
      },
      {
        "competition": "全国大学同好会サッカー選手権大会",
        "stage": "九州予選",
        "placing": "優勝",
        "team": "elan"
      },
      {
        "competition": "全国大学同好会サッカー選手権大会",
        "stage": "全国大会",
        "placing": "準優勝",
        "team": "elan"
      }
    ]
  },
  {
    "year": 2018,
    "items": [
      {
        "competition": "全国大学同好会サッカー選手権大会",
        "stage": "九州予選",
        "placing": "準優勝",
        "team": "elan"
      },
      {
        "competition": "全国大学同好会サッカー選手権大会",
        "stage": "全国大会",
        "placing": "準優勝",
        "team": "elan"
      }
    ]
  }
];
