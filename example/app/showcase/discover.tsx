import { useRouter } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import {
  type NativeScrollEvent,
  type NativeSyntheticEvent,
  ScrollView,
  type ScrollViewInstance,
  View,
} from 'react-native';
import {
  AppbarActions,
  AppbarContent,
  AppbarHeader,
  AppbarLeading,
  AppbarRow,
  AppbarSubtitle,
  AppbarTitle,
} from 'react-native-material-design/ui/app-bar';
import { Chip } from 'react-native-material-design/ui/chips';
import { Icon } from 'react-native-material-design/ui/icon';
import { IconButton } from 'react-native-material-design/ui/icon-button';
import { Snackbar, SnackbarMessage } from 'react-native-material-design/ui/snackbar';
import { Tab, Tabs } from 'react-native-material-design/ui/tabs';
import { Text } from 'react-native-material-design/ui/text';
import { StyleSheet } from 'react-native-unistyles';

import { useOpenSettings } from '../../components/shell/app-shell';
import { categoriesOf, type DiscoverTab, isTab, itemsOf, TABS } from '../../components/showcase/discover-data';
import { DiscoverFeed } from '../../components/showcase/discover-feed';
import { DiscoverHero } from '../../components/showcase/discover-hero';

/** Items the feed shows before anything loads, and how many each further page adds. */
const INITIAL_COUNT = 6;
const PAGE_SIZE = 3;

/** How long the loading indicator shows for a page, standing in for a request. */
const LOAD_DELAY_MS = 1000;

/** Loading starts when the end of the feed is closer than this many dp. */
const LOAD_DISTANCE = 240;

/** The items of the hero carousel: the first few of the tab. */
const HERO_COUNT = 5;

/** The set with `value` in it or out of it, as a new set. */
function toggled(set: ReadonlySet<string>, value: string, on: boolean): Set<string> {
  const next = new Set(set);
  if (on) next.add(value);
  else next.delete(value);
  return next;
}

/**
 * Discover, the feed canonical layout (m3.material.io/foundations/layout/canonical-examples/feed): a hero carousel
 * and a grid of cards that adds columns as the window widens and loads more as it scrolls. The screen owns what
 * the person chose, so a resize reflows the same items.
 */
export default function DiscoverScreen() {
  const router = useRouter();
  const openSettings = useOpenSettings();
  const [tab, setTab] = useState<DiscoverTab>('for-you');
  const [filters, setFilters] = useState<ReadonlySet<string>>(new Set());
  const [favourites, setFavourites] = useState<ReadonlySet<string>>(new Set());
  const [saved, setSaved] = useState<ReadonlySet<string>>(new Set());
  const [shown, setShown] = useState(INITIAL_COUNT);
  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState({ open: false, text: '' });
  const scroll = useRef<ScrollViewInstance>(null);
  const metrics = useRef({ offset: 0, view: 0, content: 0 });
  const loadingNow = useRef(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const tabItems = itemsOf(tab);
  const filtered = tabItems.filter((item) => filters.size === 0 || filters.has(item.category));
  const visible = filtered.slice(0, shown);
  const done = shown >= filtered.length;

  const resetPaging = () => {
    clearTimeout(timer.current);
    loadingNow.current = false;
    setLoading(false);
    setShown(INITIAL_COUNT);
    scroll.current?.scrollTo({ y: 0, animated: false });
  };

  const changeTab = (value: string) => {
    if (!isTab(value)) return;
    setTab(value);
    setFilters(new Set());
    resetPaging();
  };

  const changeFilter = (category: string, on: boolean) => {
    setFilters((current) => toggled(current, category, on));
    resetPaging();
  };

  const loadMore = () => {
    if (loadingNow.current || done) return;
    loadingNow.current = true;
    setLoading(true);
    timer.current = setTimeout(() => {
      loadingNow.current = false;
      setLoading(false);
      setShown((count) => count + PAGE_SIZE);
    }, LOAD_DELAY_MS);
  };

  // The feed loads when its end is close, and also when a page leaves the content shorter than the window.
  const checkEnd = () => {
    const { offset, view, content } = metrics.current;
    if (view > 0 && content - (offset + view) < LOAD_DISTANCE) loadMore();
  };

  const onScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    metrics.current.offset = event.nativeEvent.contentOffset.y;
    checkEnd();
  };

  const say = (text: string) => setNotice({ open: true, text });

  const goBack = () => {
    if (router.canGoBack()) router.back();
    else router.navigate('/showcase');
  };

  return (
    <View style={styles.screen}>
      <AppbarHeader variant="large-flexible">
        <AppbarRow>
          <AppbarLeading>
            <IconButton accessibilityLabel="Back to the showcase" tooltip="Back" onPress={goBack}>
              <Icon name="arrow_back" />
            </IconButton>
          </AppbarLeading>
          <AppbarActions>
            <IconButton accessibilityLabel="Settings" onPress={openSettings}>
              <Icon name="settings" />
            </IconButton>
          </AppbarActions>
        </AppbarRow>
        <AppbarContent>
          <AppbarTitle>Discover</AppbarTitle>
          <AppbarSubtitle>A feed that adds columns as the window grows</AppbarSubtitle>
        </AppbarContent>
      </AppbarHeader>

      <Tabs value={tab} onValueChange={changeTab}>
        {TABS.map((t) => (
          <Tab key={t.value} value={t.value}>
            <Icon name={t.icon} />
            <Text>{t.label}</Text>
          </Tab>
        ))}
      </Tabs>

      <ScrollView
        ref={scroll}
        onScroll={onScroll}
        scrollEventThrottle={16}
        onLayout={(event) => {
          metrics.current.view = event.nativeEvent.layout.height;
          checkEnd();
        }}
        onContentSizeChange={(_, height) => {
          metrics.current.content = height;
          checkEnd();
        }}
        contentContainerStyle={styles.scrollContent}
      >
        <DiscoverHero
          key={tab}
          items={tabItems.slice(0, HERO_COUNT)}
          onItemPress={(item) => say(`${item.title} is not part of this example`)}
        />
        <View style={styles.content}>
          <View style={styles.chips}>
            {categoriesOf(tab).map((category) => (
              <Chip
                key={category}
                type="filter"
                selected={filters.has(category)}
                onSelectedChange={(selected) => changeFilter(category, selected)}
              >
                <Icon selectedName="check" />
                <Text>{category}</Text>
              </Chip>
            ))}
          </View>
          <DiscoverFeed
            items={visible}
            favourites={favourites}
            saved={saved}
            onFavouriteChange={(id, selected) => setFavourites((current) => toggled(current, id, selected))}
            onSavedChange={(id, selected) => setSaved((current) => toggled(current, id, selected))}
            onShare={() => say('Sharing is not part of this example')}
            loading={loading}
            done={done}
          />
        </View>
      </ScrollView>

      <Snackbar open={notice.open} onOpenChange={(next) => setNotice((current) => ({ ...current, open: next }))}>
        <SnackbarMessage>{notice.text}</SnackbarMessage>
      </Snackbar>
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  screen: {
    flex: 1,
    backgroundColor: theme.scheme.surface,
  },
  scrollContent: {
    paddingBottom: theme.spacing[300],
  },
  content: {
    paddingHorizontal: {
      compact: theme.spacing[200],
      medium: theme.spacing[300],
    },
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: theme.spacing[100],
    paddingVertical: theme.spacing[200],
  },
}));
