import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Burger,
  Divider,
  Drawer,
  Flex,
  Group,
  ScrollArea,
  Space,
  Title,
  Tooltip,
  useMantineColorScheme,
} from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import classes from './Header.module.css';
import { dataStore } from '../../store/dataStore';

const links = [
  { link: '/', label: 'All' },
  { link: '/current-news', label: 'Current' },
];

export default function Header() {
  const [opened, { toggle, close }] = useDisclosure(false);
  const [active, setActive] = useState(links[1].link);

  const [currentNews, setCurrentNews] = useState<any>(null);

  useEffect(() => {
    const currentNewsStore$ = currentNewsStore
      .getStore()
      .subscribe((currentNews) => {
        setCurrentNews(currentNews);
      });
    return () => currentNewsStore$.unsubscribe();
  }, []);

  const items = links.map((link) => (
    <Link
      key={link.label}
      to={link.link}
      className={classes.link}
      data-active={active === link.link || undefined}
      onClick={() => {
        setActive(link.link);
      }}
      style={{
        display: currentNews ? 'flex' : 'none',
      }}
    >
      {link.label}
    </Link>
  ));

  return (
    <header className={classes.header}>
      <Flex
        justify={'space-between'}
        className={classes.inner}
        ml={'lg'}
        mr={'lg'}
      >
        <Link to='/' style={{ textDecoration: 'none', color: 'inherit' }}>
          <Logo />
        </Link>

        <div
          style={{
            display: 'flex',
            flexDirection: 'row',
            justifyContent: 'center',
          }}
        >
          <Group gap={5} visibleFrom='xs'>
            {items}
          </Group>
          <Refresh />
        </div>
        <DayNight />
        <Burger
          opened={opened}
          onClick={toggle}
          hiddenFrom='xs'
          size='sm'
          aria-label='Toggle navigation'
          style={{
            display: currentNews ? 'flex' : 'none',
          }}
        />
      </Flex>

      <Drawer
        opened={opened}
        onClose={close}
        onClick={close}
        size='100%'
        padding='md'
        title='Menu'
        hiddenFrom='xs'
        zIndex={1000000}
        transitionProps={{
          transition: 'slide-down',
          duration: 150,
          timingFunction: 'linear',
        }}
      >
        <ScrollArea h='calc(100vh - 80px' mx='-md'>
          <Divider my='sm' />
          {items}
        </ScrollArea>
      </Drawer>
    </header>
  );
}

import { IconNews } from '@tabler/icons-react';

function Logo() {
  return (
    <Flex>
      <IconNews />
      <Space w={'2px'} />
      <Title order={5} fw={'700'}>
        HN
      </Title>
    </Flex>
  );
}
import { ActionIcon } from '@mantine/core';
import { IconSun, IconMoon } from '@tabler/icons-react';
function DayNight() {
  const { colorScheme, setColorScheme, toggleColorScheme } =
    useMantineColorScheme();

  if (colorScheme == 'light') {
    return (
      <Tooltip
        label='Dark mode'
        styles={{
          tooltip: {
            backgroundColor: 'var(--mantine-color-gray-1)', // or 'var(--mantine-color-blue-light)'
            color: 'var(--mantine-color-gray-7)', // or 'var(--mantine-color-blue-light-color)'
            border: '1px solid var(--mantine-color-gray-3)',
            fontWeight: 400,
          },
        }}
      >
        <ActionIcon variant='subtle'>
          <IconMoon
            onClick={() => {
              toggleColorScheme();
              setColorScheme('dark');
            }}
          />
        </ActionIcon>
      </Tooltip>
    );
  } else {
    return (
      <Tooltip
        label='Light mode'
        styles={{
          tooltip: {
            backgroundColor: 'var(--mantine-color-gray-1)', // or 'var(--mantine-color-blue-light)'
            color: 'var(--mantine-color-gray-7)', // or 'var(--mantine-color-blue-light-color)'
            border: '1px solid var(--mantine-color-gray-3)',
            fontWeight: 400,
          },
        }}
      >
        <ActionIcon variant='subtle'>
          <IconSun
            onClick={() => {
              toggleColorScheme();
              setColorScheme('light');
            }}
          />
        </ActionIcon>
      </Tooltip>
    );
  }
}
import { IconRefresh } from '@tabler/icons-react';
import { currentNewsStore } from '../../store/currentNewsStore';

function Refresh() {
  const [loading, setLoading] = useState(false);
  return (
    <Tooltip
      label='Refresh the news list'
      styles={{
        tooltip: {
          backgroundColor: 'var(--mantine-color-gray-1)', // or 'var(--mantine-color-blue-light)'
          color: 'var(--mantine-color-gray-7)', // or 'var(--mantine-color-blue-light-color)'
          border: '1px solid var(--mantine-color-gray-3)',
          fontWeight: 400,
        },
      }}
    >
      <ActionIcon
        variant='subtle'
        loading={loading}
        onClick={() => {
          setLoading(true);
          fetch('/api/recent-news')
            .then((res) => res.json())
            .then((data) => {
              dataStore.setStore(data);
            })
            .catch((err) => console.log(err))
            .finally(() => setLoading(false));
        }}
      >
        <IconRefresh size={20} />
      </ActionIcon>
    </Tooltip>
  );
}
