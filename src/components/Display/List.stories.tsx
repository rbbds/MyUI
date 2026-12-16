import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Bell, Check, Globe, Lock, Mail, Smartphone, User } from 'lucide-react';
import { Avatar, Badge } from './Display';
import { Button } from '../Button/Button';
import { Toggle } from '../Selection/Checkbox';
import { List, ListItem } from './List';

const meta: Meta = { title: 'Data display/List', parameters: { layout: 'padded' } };
export default meta;
type Story = StoryObj;

const width = { maxWidth: 400 };

/** Rows that open a page. The chevron shows by default on a link. */
export const Navigation: Story = {
  render: () => (
    <div style={width}>
      <List title="Settings">
        <ListItem href="#" leading={<User aria-hidden />} title="Account" description="Name, email and photo" />
        <ListItem href="#" leading={<Bell aria-hidden />} title="Notifications" description="Email and push" />
        <ListItem href="#" leading={<Lock aria-hidden />} title="Privacy" description="Who can see your profile" />
        <ListItem href="#" leading={<Globe aria-hidden />} title="Language" trailing="English" />
      </List>
    </div>
  ),
};

/** People with an Avatar on the left and a Badge on the right. The rows are not interactive. */
export const People: Story = {
  render: () => (
    <div style={width}>
      <List title="Team" actions={<Button hierarchy="link" size="sm">View all</Button>}>
        <ListItem leading={<Avatar size="sm" name="Sam de Vries" />} title="Sam de Vries" description="sam@example.com" trailing={<Badge size="sm" color="success">Active</Badge>} />
        <ListItem leading={<Avatar size="sm" name="Lina Bakker" />} title="Lina Bakker" description="lina@example.com" trailing={<Badge size="sm" color="success">Active</Badge>} />
        <ListItem leading={<Avatar size="sm" name="Omar Haddad" />} title="Omar Haddad" description="omar@example.com" trailing={<Badge size="sm">Invited</Badge>} />
      </List>
    </div>
  ),
};

/** A Toggle as control: the row title and description name it for screen readers. */
export const WithControls: Story = {
  render: function Render() {
    const [on, setOn] = useState({ email: true, push: false, alerts: true });
    return (
      <div style={width}>
        <List title="Notifications">
          <ListItem leading={<Mail aria-hidden />} title="Email" description="News and product updates" control={<Toggle checked={on.email} onChange={(e) => setOn({ ...on, email: e.target.checked })} />} />
          <ListItem leading={<Smartphone aria-hidden />} title="Push" description="On this device" control={<Toggle checked={on.push} onChange={(e) => setOn({ ...on, push: e.target.checked })} />} />
          <ListItem leading={<Lock aria-hidden />} title="Security alerts" description="New sign-ins and password changes" control={<Toggle checked={on.alerts} onChange={(e) => setOn({ ...on, alerts: e.target.checked })} />} />
        </List>
      </div>
    );
  },
};

/** Choose one row. A check mark shows the choice next to the color, so it does not rely on color alone. */
export const Selectable: Story = {
  render: function Render() {
    const [lang, setLang] = useState('en');
    const options = [['en', 'English'], ['nl', 'Nederlands'], ['de', 'Deutsch'], ['fr', 'Français']] as const;
    return (
      <div style={width}>
        <List title="Language">
          {options.map(([v, label]) => (
            <ListItem key={v} title={label} selected={lang === v} onClick={() => setLang(v)} trailing={lang === v ? <Check aria-hidden /> : undefined} />
          ))}
          <ListItem title="Español" description="Coming soon" disabled onClick={() => {}} />
        </List>
      </div>
    );
  },
};

/** Plain: no card. For a list inside a Slideout, a Modal or on a mobile screen. */
export const Plain: Story = {
  render: () => (
    <div style={width}>
      <List plain aria-label="Account">
        <ListItem href="#" leading={<User aria-hidden />} title="Profile" />
        <ListItem href="#" leading={<Bell aria-hidden />} title="Notifications" trailing={<Badge size="sm" color="brand">3</Badge>} />
        <ListItem href="#" leading={<Lock aria-hidden />} title="Security" />
      </List>
    </div>
  ),
};
