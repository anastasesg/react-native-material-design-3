import { useState } from 'react';
import { View } from 'react-native';
import {
  Appbar,
  AppbarActions,
  AppbarContent,
  AppbarLeading,
  AppbarRow,
  AppbarTitle,
} from 'react-native-material-design/ui/app-bar';
import { Badge } from 'react-native-material-design/ui/badge';
import { Button } from 'react-native-material-design/ui/button';
import { Card } from 'react-native-material-design/ui/card';
import { Carousel, CarouselItem } from 'react-native-material-design/ui/carousel';
import { Checkbox, CheckboxToggle } from 'react-native-material-design/ui/checkbox';
import { Chip } from 'react-native-material-design/ui/chips';
import { Dialog, DialogTrigger } from 'react-native-material-design/ui/dialog';
import { Divider } from 'react-native-material-design/ui/divider';
import { FAB } from 'react-native-material-design/ui/fab';
import { Icon } from 'react-native-material-design/ui/icon';
import { IconButton } from 'react-native-material-design/ui/icon-button';
import {
  List,
  ListItem,
  ListItemContent,
  ListItemLabel,
  ListItemLeading,
  ListItemSupportingText,
  ListItemTrailing,
  ListItemTrailingText,
} from 'react-native-material-design/ui/lists';
import { Menu, MenuTrigger } from 'react-native-material-design/ui/menus';
import { RadioButton, RadioButtonToggle } from 'react-native-material-design/ui/radio-button';
import { Search, SearchBar, SearchInput, SearchLeading } from 'react-native-material-design/ui/search';
import { RangeSlider, Slider } from 'react-native-material-design/ui/slider';
import { Snackbar, SnackbarAction, SnackbarMessage } from 'react-native-material-design/ui/snackbar';
import { Switch, SwitchToggle } from 'react-native-material-design/ui/switch';
import { Tab, Tabs } from 'react-native-material-design/ui/tabs';
import { Text } from 'react-native-material-design/ui/text';
import {
  TextField,
  TextFieldContainer,
  TextFieldInput,
  TextFieldLabel,
  TextFieldSupportingText,
} from 'react-native-material-design/ui/text-field';
import { Toolbar, ToolbarContainer, ToolbarFab } from 'react-native-material-design/ui/toolbars';
import { Tooltip, TooltipTrigger } from 'react-native-material-design/ui/tooltips';
import { StyleSheet } from 'react-native-unistyles';

// ---------------------------------------------------------------------------
// Previews for the All other components section of the home
// ---------------------------------------------------------------------------

/** Each preview is the component the way a consumer writes it, inside a `PreviewFrame` that makes it non-interactive. */

export function AppBarPreview() {
  return (
    <View style={styles.stretchRounded}>
      <Appbar variant="small">
        <AppbarRow>
          <AppbarLeading>
            <IconButton accessibilityLabel="Back">
              <Icon name="arrow_back" />
            </IconButton>
          </AppbarLeading>
          <AppbarContent>
            <AppbarTitle>Inbox</AppbarTitle>
          </AppbarContent>
          <AppbarActions>
            <IconButton accessibilityLabel="Search">
              <Icon name="search" />
            </IconButton>
            <IconButton accessibilityLabel="More">
              <Icon name="more_vert" />
            </IconButton>
          </AppbarActions>
        </AppbarRow>
      </Appbar>
    </View>
  );
}

export function BadgePreview() {
  return (
    <View style={styles.row}>
      <Badge size="small">
        <IconButton variant="standard" accessibilityLabel="Messages">
          <Icon name="mail" />
        </IconButton>
      </Badge>
      <Badge size="large" count={8}>
        <IconButton variant="standard" accessibilityLabel="Notifications">
          <Icon name="notifications" />
        </IconButton>
      </Badge>
    </View>
  );
}

export function CardPreview() {
  return (
    <Card variant="outlined" style={styles.card}>
      <View style={styles.cardContent}>
        <Text variant="title" size="medium">
          Card title
        </Text>
        <Text variant="body" size="medium" style={styles.muted}>
          Content and actions about a single subject
        </Text>
      </View>
    </Card>
  );
}

export function CarouselPreview() {
  return (
    <View style={styles.stretch}>
      <Carousel layout="multi-browse" itemHeight={128}>
        <CarouselItem style={styles.carouselPrimary}>
          <Icon name="landscape" />
        </CarouselItem>
        <CarouselItem style={styles.carouselSecondary}>
          <Icon name="park" />
        </CarouselItem>
        <CarouselItem style={styles.carouselTertiary}>
          <Icon name="beach_access" />
        </CarouselItem>
        <CarouselItem style={styles.carouselPrimary}>
          <Icon name="sailing" />
        </CarouselItem>
      </Carousel>
    </View>
  );
}

export function CheckboxPreview() {
  return (
    <View style={styles.column}>
      <Checkbox defaultValue="selected">
        <CheckboxToggle />
        <Text>Remember me</Text>
      </Checkbox>
      <Checkbox defaultValue="unselected">
        <CheckboxToggle />
        <Text>Send updates</Text>
      </Checkbox>
    </View>
  );
}

export function ChipsPreview() {
  return (
    <View style={styles.wrap}>
      <Chip type="filter" defaultSelected>
        <Icon selectedName="check" />
        <Text>Walking</Text>
      </Chip>
      <Chip type="filter">
        <Text>Cycling</Text>
      </Chip>
      <Chip type="assist">
        <Icon name="event" />
        <Text>Add to calendar</Text>
      </Chip>
    </View>
  );
}

/** Closed: an open dialog is anchored to the window, which a card cannot hold, so the card shows its trigger. */
export function DialogPreview() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="tonal">
          <Text>Show dialog</Text>
        </Button>
      </DialogTrigger>
    </Dialog>
  );
}

export function DividerPreview() {
  return (
    <View style={styles.stretchColumn}>
      <Text variant="body" size="medium">
        Item above
      </Text>
      <Divider />
      <Text variant="body" size="medium">
        Item below
      </Text>
    </View>
  );
}

export function ListPreview() {
  return (
    <View style={styles.stretchRounded}>
      <List>
        <ListItem lines={2}>
          <ListItemLeading>
            <Icon name="person" />
          </ListItemLeading>
          <ListItemContent>
            <ListItemLabel>Alice</ListItemLabel>
            <ListItemSupportingText>Designer</ListItemSupportingText>
          </ListItemContent>
          <ListItemTrailing>
            <ListItemTrailingText>Mar 8</ListItemTrailingText>
          </ListItemTrailing>
        </ListItem>
        <ListItem lines={2}>
          <ListItemLeading>
            <Icon name="person" />
          </ListItemLeading>
          <ListItemContent>
            <ListItemLabel>Bruno</ListItemLabel>
            <ListItemSupportingText>Engineer</ListItemSupportingText>
          </ListItemContent>
          <ListItemTrailing>
            <ListItemTrailingText>Mar 6</ListItemTrailingText>
          </ListItemTrailing>
        </ListItem>
      </List>
    </View>
  );
}

/** Closed: an open menu is anchored to the window, which a card cannot hold, so the card shows its trigger. */
export function MenuPreview() {
  return (
    <Menu>
      <MenuTrigger asChild>
        <IconButton variant="tonal" accessibilityLabel="More options">
          <Icon name="more_vert" />
        </IconButton>
      </MenuTrigger>
    </Menu>
  );
}

export function RadioButtonPreview() {
  return (
    <View style={styles.column}>
      <RadioButton value="weekly" defaultSelected>
        <RadioButtonToggle />
        <Text>Weekly</Text>
      </RadioButton>
      <RadioButton value="monthly">
        <RadioButtonToggle />
        <Text>Monthly</Text>
      </RadioButton>
    </View>
  );
}

export function SearchPreview() {
  return (
    <View style={styles.stretch}>
      <Search layout="docked">
        <SearchBar>
          <SearchLeading>
            <Icon name="search" />
          </SearchLeading>
          <SearchInput placeholder="Search" />
        </SearchBar>
      </Search>
    </View>
  );
}

export function SliderPreview() {
  return (
    <View style={styles.stretchColumn}>
      <Slider defaultValue={0.5} />
      <RangeSlider defaultValue={[0.2, 0.8]} />
    </View>
  );
}

/** Closed: a snackbar is anchored to the window, which a card cannot hold, so the card shows what opens it. */
export function SnackbarPreview() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button variant="tonal" onPress={() => setOpen(true)}>
        <Text>Show snackbar</Text>
      </Button>
      <Snackbar open={open} onOpenChange={setOpen}>
        <SnackbarMessage>Message archived</SnackbarMessage>
        <SnackbarAction onPress={() => setOpen(false)}>Undo</SnackbarAction>
      </Snackbar>
    </>
  );
}

export function SwitchPreview() {
  return (
    <View style={styles.column}>
      <Switch defaultSelected>
        <SwitchToggle />
        <Text>Wi-Fi</Text>
      </Switch>
      <Switch>
        <SwitchToggle />
        <Text>Bluetooth</Text>
      </Switch>
    </View>
  );
}

export function TabsPreview() {
  return (
    <View style={styles.stretch}>
      <Tabs defaultValue="photos">
        <Tab value="photos">
          <Icon name="photo" />
          <Text>Photos</Text>
        </Tab>
        <Tab value="videos">
          <Icon name="movie" />
          <Text>Videos</Text>
        </Tab>
        <Tab value="albums">
          <Icon name="photo_album" />
          <Text>Albums</Text>
        </Tab>
      </Tabs>
    </View>
  );
}

export function TextFieldPreview() {
  return (
    <View style={styles.stretch}>
      <TextField variant="outlined">
        <TextFieldContainer>
          <TextFieldInput />
          <TextFieldLabel>Label</TextFieldLabel>
        </TextFieldContainer>
        <TextFieldSupportingText>Supporting text</TextFieldSupportingText>
      </TextField>
    </View>
  );
}

export function ToolbarPreview() {
  return (
    <Toolbar variant="floating" colorStyle="vibrant">
      <ToolbarContainer>
        <IconButton accessibilityLabel="Bold">
          <Icon name="format_bold" />
        </IconButton>
        <IconButton accessibilityLabel="Italic">
          <Icon name="format_italic" />
        </IconButton>
        <IconButton accessibilityLabel="Underline">
          <Icon name="format_underlined" />
        </IconButton>
      </ToolbarContainer>
      <ToolbarFab>
        <FAB accessibilityLabel="Add">
          <Icon name="add" />
        </FAB>
      </ToolbarFab>
    </Toolbar>
  );
}

/** Closed: an open tooltip is anchored to the window, which a card cannot hold, so the card shows its trigger. */
export function TooltipPreview() {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <IconButton variant="outlined" accessibilityLabel="Settings">
          <Icon name="settings" />
        </IconButton>
      </TooltipTrigger>
    </Tooltip>
  );
}

const styles = StyleSheet.create((theme) => ({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing[300],
  },
  column: {
    gap: theme.spacing[100],
  },
  wrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: theme.spacing[100],
  },
  stretch: {
    alignSelf: 'stretch',
  },
  stretchColumn: {
    alignSelf: 'stretch',
    gap: theme.spacing[200],
    paddingHorizontal: theme.spacing[200],
  },
  stretchRounded: {
    alignSelf: 'stretch',
    borderRadius: theme.shape.medium,
    overflow: 'hidden',
  },
  card: {
    alignSelf: 'stretch',
  },
  cardContent: {
    padding: theme.spacing[200],
    gap: theme.spacing[50],
  },
  muted: {
    color: theme.scheme.onSurfaceVariant,
  },
  carouselPrimary: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.scheme.primaryContainer,
  },
  carouselSecondary: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.scheme.secondaryContainer,
  },
  carouselTertiary: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.scheme.tertiaryContainer,
  },
}));
