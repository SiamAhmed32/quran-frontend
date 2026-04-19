import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export interface Surah {
  number: number;
  nameArabic: string;
  nameEnglish: string;
  nameTransliteration: string;
  versesCount: number;
  revelationType: string;
}

export interface Ayah {
  number: string;
  numberInSurah: number;
  arabic: string;
  translation: string;
}

export interface SearchResult {
  surahNumber: number;
  surahNameEnglish: string;
  surahNameArabic: string;
  verseNumber: string;
  translation: string;
}

export interface SearchResponse {
  success: boolean;
  query: string;
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  data: SearchResult[];
}

export const quranApi = createApi({
  reducerPath: "quranApi",
  baseQuery: fetchBaseQuery({ baseUrl: API_URL }),
  endpoints: (builder) => ({
    getSurahs: builder.query<{ success: boolean; data: Surah[] }, void>({
      query: () => "/api/surahs",
    }),
    getSurah: builder.query<{ success: boolean; data: Surah }, number>({
      query: (id) => `/api/surahs/${id}`,
    }),
    getAyahs: builder.query<{ success: boolean; data: Ayah[] }, number>({
      query: (surahId) => `/api/ayahs/${surahId}`,
    }),
    searchAyahs: builder.query<SearchResponse, { q: string; page?: number; limit?: number }>({
      query: ({ q, page = 1, limit = 20 }) =>
        `/api/search?q=${encodeURIComponent(q)}&page=${page}&limit=${limit}`,
    }),
  }),
});

export const {
  useGetSurahsQuery,
  useGetSurahQuery,
  useGetAyahsQuery,
  useSearchAyahsQuery,
} = quranApi;
