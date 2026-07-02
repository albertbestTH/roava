import { Map, MapPin, Route, Search } from "lucide-react";
import type { SearchEntityType, SearchResult, SearchSuggestion } from "@/types/search";

interface SearchCounts {
  total: number;
  routes: number;
  places: number;
  provinces: number;
}

interface SearchHeroProps {
  query: string;
  counts: SearchCounts;
}

interface SearchResultGroupProps {
  title: string;
  eyebrow: string;
  results: SearchResult[];
  query: string;
  emptyTitle: string;
  emptyBody: string;
}

const entityLabels: Record<SearchEntityType, string> = {
  route: "เส้นทาง",
  place: "สถานที่",
  province: "จังหวัด",
};

const entityIcons = {
  route: Route,
  place: MapPin,
  province: Map,
};

function searchHref(query: string) {
  const params = new URLSearchParams();
  params.set("q", query);
  return "/search?" + params.toString();
}

function uniqueTerms(query: string) {
  return Array.from(new Set(query.toLocaleLowerCase("th-TH").split(/\s+/).filter(Boolean))).sort(
    (a, b) => b.length - a.length,
  );
}

export function HighlightedText({ text, query }: { text?: string; query: string }) {
  if (!text) return null;

  const terms = uniqueTerms(query);
  if (terms.length === 0) return <>{text}</>;

  const lowerText = text.toLocaleLowerCase("th-TH");
  const segments: Array<{ text: string; match: boolean }> = [];
  let cursor = 0;

  while (cursor < text.length) {
    let nextIndex = -1;
    let matchedTerm = "";

    for (const term of terms) {
      const index = lowerText.indexOf(term, cursor);
      if (index !== -1 && (nextIndex === -1 || index < nextIndex)) {
        nextIndex = index;
        matchedTerm = term;
      }
    }

    if (nextIndex === -1) {
      segments.push({ text: text.slice(cursor), match: false });
      break;
    }

    if (nextIndex > cursor) {
      segments.push({ text: text.slice(cursor, nextIndex), match: false });
    }

    segments.push({ text: text.slice(nextIndex, nextIndex + matchedTerm.length), match: true });
    cursor = nextIndex + matchedTerm.length;
  }

  return (
    <>
      {segments.map((segment, index) =>
        segment.match ? <mark key={index}>{segment.text}</mark> : <span key={index}>{segment.text}</span>,
      )}
    </>
  );
}

export function SearchHero({ query, counts }: SearchHeroProps) {
  return (
    <section className="roava-shell routes-page-hero search-hero">
      <p>Roava Search</p>
      <h1>ค้นหาเส้นทาง สถานที่ และจังหวัด</h1>
      <span>
        ค้นหาข้อมูล Road Trip ทั่วไทยจากชุดข้อมูล Roava เดียวกันกับหน้า Routes, Places และ Provinces
      </span>
      <form className="search-form panel" action="/search">
        <Search size={19} aria-hidden="true" />
        <input
          aria-label="ค้นหา Roava"
          defaultValue={query}
          name="q"
          placeholder="ลองค้นหา เชียงใหม่, จุดชมวิว, ภูเก็ต..."
          type="search"
        />
        <button className="primary-button" type="submit">ค้นหา</button>
      </form>
      {query ? (
        <div className="search-count-strip" aria-label="Search result counts">
          <b>{counts.total} ผลลัพธ์ทั้งหมด</b>
          <b>{counts.routes} เส้นทาง</b>
          <b>{counts.places} สถานที่</b>
          <b>{counts.provinces} จังหวัด</b>
        </div>
      ) : null}
    </section>
  );
}

export function SearchSuggestions({ suggestions }: { suggestions: SearchSuggestion[] }) {
  return (
    <section className="roava-shell search-suggestions-section">
      <div className="panel search-suggestions-panel">
        <div className="search-suggestions-copy">
          <p>คำค้นยอดนิยม</p>
          <h2>เริ่มจากเส้นทางและจังหวัดที่มีใน Roava</h2>
          <span>เลือกคำค้นเพื่อดูผลลัพธ์จากฐานข้อมูลจำลองปัจจุบัน</span>
        </div>
        {suggestions.length > 0 ? (
          <div className="search-suggestion-grid">
            {suggestions.map((suggestion) => {
              const Icon = suggestion.entityType ? entityIcons[suggestion.entityType] : Search;
              return (
                <a href={searchHref(suggestion.query)} key={suggestion.id}>
                  <Icon size={17} aria-hidden="true" />
                  <span>{suggestion.label}</span>
                  {suggestion.entityType ? <small>{entityLabels[suggestion.entityType]}</small> : null}
                </a>
              );
            })}
          </div>
        ) : (
          <div className="search-empty-state">
            <h2>ยังไม่มีคำแนะนำ</h2>
            <p>เมื่อชุดข้อมูลพร้อมมากขึ้น Roava จะแสดงคำค้นที่เหมาะกับการสำรวจมากขึ้น</p>
          </div>
        )}
      </div>
    </section>
  );
}

export function SearchResultsSummary({ query, counts }: { query: string; counts: SearchCounts }) {
  return (
    <section className="roava-shell search-results-summary">
      <div>
        <p>ผลการค้นหา</p>
        <h2>
          <span>“{query}”</span>
          พบ {counts.total} ผลลัพธ์
        </h2>
      </div>
      <a className="secondary-button" href="/search">ล้างคำค้น</a>
    </section>
  );
}

function SearchEmptyState({ title, body }: { title: string; body: string }) {
  return (
    <div className="search-empty-state panel">
      <h2>{title}</h2>
      <p>{body}</p>
      <a className="secondary-button" href="/search">ดูคำค้นยอดนิยม</a>
    </div>
  );
}

function SearchResultCard({ result, query }: { result: SearchResult; query: string }) {
  const Icon = entityIcons[result.entityType];

  return (
    <a className={"search-result-card " + result.entityType} href={result.navigationPath}>
      {result.image ? (
        <img alt="" src={result.image} />
      ) : (
        <div className="search-result-visual" aria-hidden="true">
          <Icon size={24} />
        </div>
      )}
      <div className="search-result-body">
        <div className="search-result-kicker">
          <span>{entityLabels[result.entityType]}</span>
          {result.matchedFields.length > 0 ? <small>ตรงกัน {result.matchedFields.length}</small> : null}
        </div>
        <h3><HighlightedText text={result.title} query={query} /></h3>
        {result.subtitle ? <p className="search-result-subtitle"><HighlightedText text={result.subtitle} query={query} /></p> : null}
        {result.description ? <p><HighlightedText text={result.description} query={query} /></p> : null}
        {result.tags.length > 0 ? (
          <div className="search-result-tags">
            {result.tags.slice(0, 3).map((tag) => <span key={tag}><HighlightedText text={tag} query={query} /></span>)}
          </div>
        ) : null}
      </div>
    </a>
  );
}

export function SearchResultGroup({
  title,
  eyebrow,
  results,
  query,
  emptyTitle,
  emptyBody,
}: SearchResultGroupProps) {
  return (
    <section className="roava-shell section-block search-result-section">
      <div className="section-heading">
        <div>
          <p>{eyebrow}</p>
          <h2>{title} ({results.length})</h2>
        </div>
      </div>
      {results.length > 0 ? (
        <div className="search-result-grid">
          {results.map((result) => <SearchResultCard key={result.id} result={result} query={query} />)}
        </div>
      ) : (
        <SearchEmptyState title={emptyTitle} body={emptyBody} />
      )}
    </section>
  );
}
