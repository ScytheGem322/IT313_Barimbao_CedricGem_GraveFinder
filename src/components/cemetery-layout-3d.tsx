/* eslint-disable react-hooks/immutability -- Reanimated shared values are intentionally mutable in gesture callbacks and map focus effects. */
import { useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, { useAnimatedStyle, useSharedValue } from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';

import { SAN_MARTIN_LAYOUT, type CemeteryBlock } from '@/data/cemetery-layout';

const BOARD_WIDTH = 680;
const BOARD_HEIGHT = 680;
const MIN_ZOOM = 0.4;
const MAX_ZOOM = 1.8;

export function CemeteryLayout3D({ selectedCode, onSelect, focusTarget = false }: { selectedCode: string; onSelect: (block: CemeteryBlock) => void; focusTarget?: boolean }) {
  const targetBlock = focusTarget ? SAN_MARTIN_LAYOUT.find((block) => block.code === selectedCode) : undefined;
  const routePoints = targetBlock ? [
    { x: 106, y: 640 },
    { x: 342, y: 640 },
    { x: 342, y: targetBlock.y + targetBlock.height / 2 },
    { x: targetBlock.x + targetBlock.width / 2, y: targetBlock.y + targetBlock.height / 2 },
  ] : [];
  const scale = useSharedValue(1);
  const savedScale = useSharedValue(1);
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  const [zoomLabel, setZoomLabel] = useState(1);
  const [viewportSize, setViewportSize] = useState({ width: 0, height: 0 });
  const didSetInitialView = useRef(false);
  const lastFocusedCode = useRef<string | null>(null);

  useEffect(() => {
    const target = focusTarget ? SAN_MARTIN_LAYOUT.find((block) => block.code === selectedCode) : undefined;
    if (!target || viewportSize.width === 0 || viewportSize.height === 0) {
      lastFocusedCode.current = null;
      return;
    }
    if (lastFocusedCode.current === selectedCode) return;
    lastFocusedCode.current = selectedCode;
    const targetScale = Math.min(MAX_ZOOM, Math.max(1.15, Math.min(viewportSize.width, viewportSize.height) / 430));
    scale.value = targetScale;
    savedScale.value = targetScale;
    translateX.value = (BOARD_WIDTH / 2 - (target.x + target.width / 2)) * targetScale;
    translateY.value = (BOARD_HEIGHT / 2 - (target.y + target.height / 2)) * targetScale;
    setZoomLabel(targetScale);
  }, [focusTarget, selectedCode, viewportSize.height, viewportSize.width, scale, savedScale, translateX, translateY]);

  const pinch = Gesture.Pinch()
    .onUpdate((event) => {
      scale.value = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, savedScale.value * event.scale));
    })
    .onEnd(() => {
      savedScale.value = scale.value;
      scheduleOnRN(setZoomLabel, scale.value);
    });

  const pan = Gesture.Pan()
    .minDistance(8)
    .onChange((event) => {
      if (event.numberOfPointers === 1) {
        translateX.value += event.changeX;
        translateY.value += event.changeY;
      }
    });

  const mapGesture = Gesture.Simultaneous(pinch, pan);
  const canvasStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: translateX.value },
      { translateY: translateY.value },
      { scale: scale.value },
    ],
  }));

  function setZoom(nextZoom: number) {
    const clampedZoom = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, nextZoom));
    scale.value = clampedZoom;
    savedScale.value = clampedZoom;
    setZoomLabel(clampedZoom);
  }

  return (
    <View style={styles.container}>
      <View
        style={styles.viewport}
        onLayout={(event) => {
          const { width, height } = event.nativeEvent.layout;
          setViewportSize({ width, height });
          if (didSetInitialView.current) return;
          didSetInitialView.current = true;
          const initialScale = Math.min(1, (width - 24) / BOARD_WIDTH, (height - 24) / BOARD_HEIGHT);
          const safeScale = Math.max(MIN_ZOOM, initialScale);
          scale.value = safeScale;
          savedScale.value = safeScale;
          setZoomLabel(safeScale);
        }}>
        <GestureDetector gesture={mapGesture}>
          <Animated.View style={[styles.canvas, canvasStyle]}>
            <View style={styles.board}>
              {/* Narrow, pale footpaths follow the open aisles in the hand sketch. */}
              <View pointerEvents="none" style={[styles.path, styles.pathWest]} />
              <View pointerEvents="none" style={[styles.path, styles.pathMiddle]} />
              <View pointerEvents="none" style={[styles.path, styles.pathEast]} />
              <View pointerEvents="none" style={[styles.path, styles.pathOuter]} />
              <View pointerEvents="none" style={[styles.path, styles.pathSouth]} />

              <View pointerEvents="none" style={styles.crossPlaza}>
                <View style={styles.crossVertical} />
                <View style={styles.crossHorizontal} />
              </View>
              <View style={styles.exitGate}><Text style={styles.gateText}>EXIT</Text></View>
              <View style={styles.entranceGate}><Text style={styles.gateText}>ENTRANCE</Text></View>

              {routePoints.slice(0, -1).map((point, index) => {
                const next = routePoints[index + 1];
                const horizontal = point.y === next.y;
                const length = Math.hypot(next.x - point.x, next.y - point.y);
                return (
                  <View
                    key={`route-${index}`}
                    pointerEvents="none"
                    style={[styles.routeSegment, horizontal
                      ? { left: Math.min(point.x, next.x), top: point.y - 2, width: length, height: 4 }
                      : { left: point.x - 2, top: Math.min(point.y, next.y), width: 4, height: length }]}
                  />
                );
              })}
              {focusTarget && <View pointerEvents="none" style={styles.routeStart}><Text style={styles.routeStartText}>START</Text></View>}

              {SAN_MARTIN_LAYOUT.map((block) => {
                const selected = selectedCode === block.code;
                return (
                  <Pressable
                    key={block.code}
                    accessibilityRole="button"
                    accessibilityLabel={`${block.code}, ${block.count} graves`}
                    accessibilityState={{ selected }}
                    onPress={() => onSelect(block)}
                    style={[
                      styles.block,
                      block.vertical ? styles.verticalBlock : styles.horizontalBlock,
                      selected && styles.selectedBlock,
                      { left: block.x, top: block.y, width: block.width, height: block.height },
                    ]}>
                    <Text numberOfLines={1} style={[styles.blockCode, block.vertical && styles.verticalCode, selected && styles.selectedText]}>{block.code}</Text>
                    <Text style={[styles.blockCount, selected && styles.selectedText]}>{block.count}</Text>
                  </Pressable>
                );
              })}
              {focusTarget && SAN_MARTIN_LAYOUT.find((block) => block.code === selectedCode) && (() => {
                const target = SAN_MARTIN_LAYOUT.find((block) => block.code === selectedCode)!;
                return (
                  <View pointerEvents="none" style={[styles.targetMarker, { left: target.x + target.width / 2 - 25, top: target.y + target.height / 2 - 25 }]}>
                    <View style={styles.targetDot} />
                    <Text style={styles.targetLabel}>TARGET BLOCK</Text>
                  </View>
                );
              })()}
              <Text pointerEvents="none" style={styles.northLabel}>N ↑</Text>
            </View>
          </Animated.View>
        </GestureDetector>
      </View>
      <Text style={styles.panHint}>Pinch with two fingers to zoom. Drag with one finger to move the plan.</Text>
      <View style={styles.zoomControls}>
        <Pressable accessibilityRole="button" accessibilityLabel="Zoom in on cemetery layout" onPress={() => setZoom(zoomLabel + 0.2)} style={styles.zoomButton}>
          <Text style={styles.zoomButtonText}>+</Text>
        </Pressable>
        <Text accessibilityLabel={`Zoom ${Math.round(zoomLabel * 100)} percent`} style={styles.zoomLevel}>{Math.round(zoomLabel * 100)}%</Text>
        <Pressable accessibilityRole="button" accessibilityLabel="Zoom out on cemetery layout" onPress={() => setZoom(zoomLabel - 0.2)} style={styles.zoomButton}>
          <Text style={styles.zoomButtonText}>−</Text>
        </Pressable>
        <Pressable accessibilityRole="button" accessibilityLabel="Reset cemetery layout view" onPress={() => {
          setZoom(1);
          translateX.value = 0;
          translateY.value = 0;
        }} style={styles.resetButton}>
          <Text style={styles.resetText}>Reset</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  viewport: { flex: 1, overflow: 'hidden', alignItems: 'center', justifyContent: 'center' },
  canvas: { width: BOARD_WIDTH, height: BOARD_HEIGHT },
  board: {
    width: BOARD_WIDTH,
    height: BOARD_HEIGHT,
    backgroundColor: '#F7F7F3',
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#77818A',
    overflow: 'hidden',
    shadowColor: '#24313A',
    shadowOpacity: 0.12,
    shadowRadius: 5,
    shadowOffset: { width: 2, height: 3 },
    elevation: 3,
  },
  path: { position: 'absolute', backgroundColor: '#E8E6DF', borderRadius: 4, opacity: 0.8, zIndex: 0 },
  pathWest: { left: 342, top: 34, width: 5, height: 570 },
  pathMiddle: { left: 548, top: 34, width: 5, height: 565 },
  pathEast: { left: 633, top: 202, width: 5, height: 430 },
  pathOuter: { left: 62, top: 219, width: 590, height: 5 },
  pathSouth: { left: 64, top: 640, width: 580, height: 4 },
  crossPlaza: { position: 'absolute', left: 391, top: 320, width: 58, height: 48, borderRadius: 28, backgroundColor: '#F7F7F3', borderWidth: 1, borderColor: '#66717B', alignItems: 'center', justifyContent: 'center', zIndex: 2 },
  crossVertical: { position: 'absolute', width: 4, height: 24, backgroundColor: '#65717A' },
  crossHorizontal: { position: 'absolute', width: 24, height: 4, backgroundColor: '#65717A' },
  exitGate: { position: 'absolute', top: 1, right: 102, width: 50, height: 24, backgroundColor: '#F7F7F3', alignItems: 'center', justifyContent: 'center', zIndex: 2 },
  entranceGate: { position: 'absolute', bottom: 2, left: 42, width: 92, height: 18, backgroundColor: '#F7F7F3', alignItems: 'center', justifyContent: 'center', zIndex: 2 },
  gateText: { color: '#313A42', fontSize: 9, fontWeight: '900', letterSpacing: 0.5 },
  block: {
    position: 'absolute',
    zIndex: 1,
    borderRadius: 2,
    borderWidth: 1,
    borderColor: '#7D8790',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 3,
    paddingVertical: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  horizontalBlock: { flexDirection: 'row', gap: 5 },
  verticalBlock: { flexDirection: 'column', gap: 3 },
  selectedBlock: { backgroundColor: '#DCEBFF', borderColor: '#1F5FA4', zIndex: 3 },
  blockCode: { color: '#28455A', fontSize: 9, fontWeight: '900' },
  verticalCode: { fontSize: 8 },
  blockCount: { color: '#59706C', fontSize: 8, fontWeight: '700' },
  selectedText: { color: '#064DA5' },
  targetMarker: { position: 'absolute', zIndex: 10, width: 50, alignItems: 'center', gap: 2 },
  routeSegment: { position: 'absolute', zIndex: 6, backgroundColor: '#0759BF', borderRadius: 3, opacity: 0.9 },
  routeStart: { position: 'absolute', zIndex: 7, left: 91, top: 625, backgroundColor: '#0759BF', borderWidth: 2, borderColor: '#FFFFFF', borderRadius: 8, paddingHorizontal: 4, paddingVertical: 2 },
  routeStartText: { color: '#FFFFFF', fontSize: 6, fontWeight: '900' },
  targetDot: { width: 22, height: 22, borderRadius: 11, backgroundColor: '#0759BF', borderWidth: 3, borderColor: '#FFFFFF', shadowColor: '#10243A', shadowOpacity: 0.35, shadowRadius: 4, elevation: 4 },
  targetLabel: { color: '#FFFFFF', backgroundColor: '#0759BF', overflow: 'hidden', borderRadius: 5, paddingHorizontal: 4, paddingVertical: 2, fontSize: 6, fontWeight: '900' },
  northLabel: { position: 'absolute', right: 10, bottom: 8, color: '#586752', fontSize: 10, fontWeight: '800' },
  panHint: { color: '#6B7C98', fontSize: 10, textAlign: 'center', paddingTop: 8 },
  zoomControls: { position: 'absolute', right: 12, top: 12, alignItems: 'center', backgroundColor: '#FFFFFF', borderRadius: 14, padding: 5, borderWidth: 1, borderColor: '#D7E3EE', shadowColor: '#20354A', shadowOpacity: 0.16, shadowRadius: 6, shadowOffset: { width: 0, height: 2 }, elevation: 5 },
  zoomButton: { width: 38, height: 38, borderRadius: 10, alignItems: 'center', justifyContent: 'center', backgroundColor: '#0759BF' },
  zoomButtonText: { color: '#FFFFFF', fontSize: 24, lineHeight: 28, fontWeight: '700' },
  zoomLevel: { color: '#28455A', fontSize: 9, fontWeight: '800', paddingVertical: 6 },
  resetButton: { paddingHorizontal: 5, paddingVertical: 6 },
  resetText: { color: '#0759BF', fontSize: 9, fontWeight: '700' },
});
