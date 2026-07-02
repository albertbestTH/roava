import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import {
  SearchHero,
  SearchResultGroup,
  SearchResultsSummary,
  SearchSuggestions,
} from "@/components/search/search-sections";
import { getPopularSearchSuggestions, search } from "@/lib/search-repository";
import type { SearchEntityType, SearchResult } from "@/types/search";
import { roavaStyles } from "../roava-styles";
import { searchStyles } from "./search-styles";

type SearchPageParams = {
  q?: string;
};

type SearchPageProps = {
  searchParams?: Promise<SearchPageParams>;
};

const resultLimit = 120;

function groupResults(results: SearchResult[]) {
  return {
    route: results.filter((result) => result.entityType === "route"),
    place: results.filter((result) => result.entityType === "place"),
    province: results.filter((result) => result.entityType === "province"),
  } satisfies Record<SearchEntityType, SearchResult[]>;
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const params = (await searchParams) ?? {};
  const query = (params.q ?? "").trim();
  const results = query ? search(query, undefined, { limit: resultLimit }) : [];
  const groupedResults = groupResults(results);
  const counts = {
    total: results.length,
    routes: groupedResults.route.length,
    places: groupedResults.place.length,
    provinces: groupedResults.province.length,
  };
  const suggestions = query ? [] : getPopularSearchSuggestions(12);

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: roavaStyles + searchStyles }} />
      <main className="roava-page">
        <SiteHeader />
        <SearchHero query={query} counts={counts} />
        {query ? (
          <>
            <SearchResultsSummary query={query} counts={counts} />
            <SearchResultGroup
              eyebrow="Matching Routes"
              title="เส้นทาง"
              results={groupedResults.route}
              query={query}
              emptyTitle="ไม่พบเส้นทางที่ตรงกับคำค้นนี้"
              emptyBody="ลองค้นหาด้วยชื่อจังหวัด ภูมิภาค หรือคำอย่าง coastal, mountain, weekend"
            />
            <SearchResultGroup
              eyebrow="Matching Places"
              title="สถานที่"
              results={groupedResults.place}
              query={query}
              emptyTitle="ไม่พบสถานที่ที่ตรงกับคำค้นนี้"
              emptyBody="ลองค้นหาด้วยชื่อสถานที่ หมวดหมู่ เช่น วัด จุดชมวิว น้ำตก หรือชื่อจังหวัด"
            />
            <SearchResultGroup
              eyebrow="Matching Provinces"
              title="จังหวัด"
              results={groupedResults.province}
              query={query}
              emptyTitle="ไม่พบจังหวัดที่ตรงกับคำค้นนี้"
              emptyBody="ลองค้นหาด้วยชื่อจังหวัดภาษาไทย ภาษาอังกฤษ หรือชื่อภูมิภาค"
            />
          </>
        ) : (
          <SearchSuggestions suggestions={suggestions} />
        )}
        <SiteFooter />
      </main>
    </>
  );
}
