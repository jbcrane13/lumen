import { StrictMode, useState } from "react";
import { createRoot } from "react-dom/client";
import "../src/fonts.css";
import "../src/styles.css";
import {
  Button, Card, LargeTitle, List, ListRow, ListSection, SearchField, SegmentedControl, SettingsIcon, Sheet,
  Sidebar, SidebarItem, SidebarSection, SplitView, StatusLabel, TabBar, Toggle, Toolbar, ToolbarGroup, ToolbarItem,
  setTheme, type LumenTheme,
} from "../src";

const icon = (d: string) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d={d} />
  </svg>
);
const Bell = icon("M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.94 1.94 0 0 0 3.4 0");
const Wifi = icon("M5 12.6a10 10 0 0 1 14 0M8.5 16.1a5 5 0 0 1 7 0M12 19.5h.01M1.4 9a16 16 0 0 1 21.2 0");
const Home = icon("M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1Z");
const Grid = icon("M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z");
const User = icon("M20 21a8 8 0 0 0-16 0M12 13a5 5 0 1 0 0-10 5 5 0 0 0 0 10");
const Plus = icon("M12 5v14M5 12h14");
const Share = icon("M12 3v13M7 8l5-5 5 5M5 14v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5");
const Folder = icon("M3 6a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z");

function Catalog() {
  const [theme, setT] = useState<LumenTheme>(() => (new URLSearchParams(location.search).get("theme") as LumenTheme) ?? "system");
  const [notify, setNotify] = useState(true);
  const [range, setRange] = useState("week");
  const [query, setQuery] = useState("");
  const [tab, setTab] = useState("home");
  const [sheet, setSheet] = useState(false);
  setTheme(theme);

  return (
    <SplitView
      sidebar={
        <Sidebar>
          <SidebarSection title="Library">
            <SidebarItem label="All Documents" icon={Folder} count={24} selected />
            <SidebarItem label="Shared" icon={User} count={3} />
            <SidebarItem label="Recents" icon={Grid} />
          </SidebarSection>
        </Sidebar>
      }
    >
      <Toolbar
        leading={<SegmentedControl aria-label="Theme" value={theme} onChange={setT}
          options={[{ value: "system", label: "Auto" }, { value: "light", label: "Light" }, { value: "dark", label: "Dark" }]} />}
        trailing={
          <ToolbarGroup>
            <ToolbarItem label="Share" icon={Share} />
            <ToolbarItem label="Add" icon={Plus} tinted onClick={() => setSheet(true)} />
          </ToolbarGroup>
        }
      />
      <LargeTitle>Lumen</LargeTitle>
      <div style={{ display: "grid", gap: "var(--space-6)", padding: "var(--space-4)", maxWidth: "44rem", paddingBottom: "8rem" }}>
        <SearchField value={query} onChange={setQuery} placeholder="Search documents" />

        <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-2)" }}>
          <Button variant="prominent" onClick={() => setSheet(true)}>Continue</Button>
          <Button variant="glass">Not Now</Button>
          <Button variant="glass" iconOnly icon={Plus} aria-label="Add" />
          <Button variant="bordered">Add Photos</Button>
          <Button variant="plain">Learn More</Button>
          <Button variant="prominent" disabled>Disabled</Button>
        </div>

        <List>
          <ListSection title="Controls" footer="Toggles and segments take the accent from the tokens.">
            <ListRow title="Allow Notifications" icon={<SettingsIcon>{Bell}</SettingsIcon>}
              accessory={<Toggle checked={notify} onChange={setNotify} aria-label="Allow Notifications" />} />
            <ListRow title="Sync" subtitle="Last synced 2 min ago" value="On" icon={<SettingsIcon>{Wifi}</SettingsIcon>} onClick={() => {}} />
            <ListRow title="Range" accessory={<SegmentedControl aria-label="Range" value={range} onChange={setRange}
              options={[{ value: "day", label: "Day" }, { value: "week", label: "Week" }, { value: "month", label: "Month" }]} />} />
          </ListSection>
          <ListSection title="Status">
            <ListRow title={<StatusLabel status="success">Backed up today</StatusLabel>} />
            <ListRow title={<StatusLabel status="warning">Storage almost full</StatusLabel>} />
            <ListRow title={<StatusLabel status="danger">Couldn't sync</StatusLabel>} />
          </ListSection>
          <ListSection>
            <ListRow title="Sign Out" destructive onClick={() => {}} />
          </ListSection>
        </List>

        <Card>
          <div className="lm-subheadline lm-secondary">Steps today</div>
          <div className="lm-numeric-display">12,480</div>
          <StatusLabel status="success">Goal reached</StatusLabel>
        </Card>
      </div>

      <TabBar value={tab} onChange={setTab} onSearch={() => {}}
        tabs={[{ value: "home", label: "Home", icon: Home }, { value: "browse", label: "Browse", icon: Grid }, { value: "profile", label: "Profile", icon: User }]} />

      <Sheet open={sheet} onClose={() => setSheet(false)} title="New Document" glass
        leading={<Button variant="plain" onClick={() => setSheet(false)}>Cancel</Button>}
        trailing={<Button variant="plain" onClick={() => setSheet(false)}>Done</Button>}>
        <p className="lm-callout lm-secondary">Sheets use the native dialog element, so focus, Escape and the scrim work out of the box.</p>
        <Button variant="prominent" size="large" onClick={() => setSheet(false)}>Create</Button>
      </Sheet>
    </SplitView>
  );
}

createRoot(document.getElementById("root")!).render(<StrictMode><Catalog /></StrictMode>);
