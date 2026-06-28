import { NativeTabs, Icon, Label } from 'expo-router/unstable-native-tabs';

export default function TabLayout() {
    return (
        <NativeTabs>
            <NativeTabs.Trigger name="index">
                <Label>Home</Label>
                <Icon sf="house.fill"
                drawable="ic_menu_view" />
            </NativeTabs.Trigger>

            <NativeTabs.Trigger name="search">
                <Icon sf="magnifyingglass"
                drawable='ic_menu_search' />
                <Label>Search</Label>
            </NativeTabs.Trigger>

            {/* create property */}

            <NativeTabs.Trigger name="saved">
                <Icon sf="heart.fill"
                drawable='ic_menu_myplaces' />
                <Label>Saved</Label>
            </NativeTabs.Trigger>

            <NativeTabs.Trigger name="profile">
                <Icon sf="person.circle"
                drawable='ic_menu_manage' />
                <Label>Profile</Label>
            </NativeTabs.Trigger>

        </NativeTabs>
    );
}
