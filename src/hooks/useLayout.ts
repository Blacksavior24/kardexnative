import { useWindowDimensions } from 'react-native';

const TABLET_BREAKPOINT = 600;

export function useLayout() {
  const { width, height } = useWindowDimensions();
  const isTablet = width >= TABLET_BREAKPOINT;
  const isCompact = width < TABLET_BREAKPOINT;

  return {
    width,
    height,
    isTablet,
    isCompact,
    horizontalPadding: isCompact ? 12 : 20,
  };
}
