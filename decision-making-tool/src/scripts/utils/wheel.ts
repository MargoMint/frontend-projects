import type { OptionData } from './create-option';

type WheelOptions = {
  canvas: HTMLCanvasElement;
  options: OptionData[];
  duration: number;
  onSpinEnd: (option: OptionData) => void;
  onUpdate: (optionTitle: string) => void;
};

type WheelConfig = {
  POINTER_HEIGHT: number;
  POINTER_WIDTH: number;
  TEXT_FONT: string;
  TEXT_ALIGN: 'start' | 'end' | 'left' | 'right' | 'center';
  TEXT_COLOR: string;
  BORDER_COLOR: string;
  WHEEL_ACCENT_COLOR: string;
  MAX_COLOR_VALUE: number;
  BORDER_WIDTH: number;
  CENTER_CIRCLE_RADIUS: number;
  TURN_RATIO: number;
  DECELERATION_RATIO: number;
  SHADOW_BLUR: number;
  SHADOW_OFFSET: number;
  SHADOW_COLOR: string;
  MAX_SECTION_LARGE_TEXT_HEIGHT: number;
  MAX_SECTION_SMALL_TEXT_HEIGHT: number;
  TEXT_MARGIN: number;
  MAX_SECTION_LARGE_TEXT_LENGTH: number;
};

const WHEEL_CONFIG: WheelConfig = {
  POINTER_HEIGHT: 30,
  POINTER_WIDTH: 40,
  TEXT_FONT: '14px Montserrat',
  TEXT_ALIGN: 'right',
  TEXT_COLOR: 'white',
  BORDER_COLOR: 'black',
  WHEEL_ACCENT_COLOR: '#202020',
  MAX_COLOR_VALUE: 0xffffff,
  BORDER_WIDTH: 2,
  CENTER_CIRCLE_RADIUS: 30,
  TURN_RATIO: 0.18,
  DECELERATION_RATIO: 1.4,
  SHADOW_BLUR: 4,
  SHADOW_OFFSET: 2,
  SHADOW_COLOR: 'rgba(0, 0, 0, 0.8)',
  MAX_SECTION_LARGE_TEXT_HEIGHT: 52,
  MAX_SECTION_SMALL_TEXT_HEIGHT: 14,
  TEXT_MARGIN: 40,
  MAX_SECTION_LARGE_TEXT_LENGTH: 9,
};

export function createWheel({
  canvas,
  options,
  duration,
  onSpinEnd,
  onUpdate,
}: WheelOptions): {
  spinWheel: (customDuration?: number) => void;
} {
  const context = canvas.getContext('2d');
  if (!context) {
    throw new Error('Unable to get 2d context.');
  }

  let startAngle = 0;
  let isSpinning = false;
  const totalWeight = options.reduce((sum, option) => sum + option.weight, 0);
  const colors = options.map(() => getRandomColor());

  drawWheel();

  return { spinWheel };

  function drawWheel(): void {
    if (!context) return;
    context.clearRect(0, 0, canvas.width, canvas.height);
    let currentAngle = startAngle;

    const radiusOfCanvas = canvas.width / 2;

    options.forEach((option, i) => {
      const sliceAngle = (option.weight / totalWeight) * (Math.PI * 2);
      drawSector(currentAngle, sliceAngle, colors[i], radiusOfCanvas);
      drawText(option.title, currentAngle, sliceAngle, radiusOfCanvas);
      currentAngle += sliceAngle;
    });

    drawCenterCircle(radiusOfCanvas);
    drawPointer(radiusOfCanvas);
  }

  function drawSector(
    startAngle: number,
    sliceAngle: number,
    color: string,
    radiusOfCanvas: number,
  ): void {
    if (!context) return;
    context.beginPath();
    context.moveTo(radiusOfCanvas, radiusOfCanvas);
    context.arc(
      radiusOfCanvas,
      radiusOfCanvas,
      radiusOfCanvas,
      startAngle,
      startAngle + sliceAngle,
    );
    context.closePath();
    context.fillStyle = color;
    context.fill();
    context.strokeStyle = WHEEL_CONFIG.BORDER_COLOR;
    context.lineWidth = WHEEL_CONFIG.BORDER_WIDTH;
    context.stroke();
  }

  function drawText(
    text: string,
    startAngle: number,
    sliceAngle: number,
    radiusOfCanvas: number,
  ): void {
    if (!context) return;

    context.save();
    context.translate(radiusOfCanvas, radiusOfCanvas);
    context.rotate(startAngle + sliceAngle / 2);
    context.textAlign = WHEEL_CONFIG.TEXT_ALIGN;
    context.fillStyle = WHEEL_CONFIG.TEXT_COLOR;
    context.font = WHEEL_CONFIG.TEXT_FONT;

    const sectionHeight = radiusOfCanvas * Math.sin(sliceAngle / 2);
    console.log(sectionHeight);
    if (
      (sectionHeight < WHEEL_CONFIG.MAX_SECTION_LARGE_TEXT_HEIGHT &&
        text.length > WHEEL_CONFIG.MAX_SECTION_LARGE_TEXT_LENGTH) ||
      sectionHeight < WHEEL_CONFIG.MAX_SECTION_SMALL_TEXT_HEIGHT
    ) {
      context.restore();
      return;
    }

    context.shadowColor = WHEEL_CONFIG.SHADOW_COLOR;
    context.shadowBlur = WHEEL_CONFIG.SHADOW_BLUR;
    context.shadowOffsetX = WHEEL_CONFIG.SHADOW_OFFSET;
    context.shadowOffsetY = WHEEL_CONFIG.SHADOW_OFFSET;

    const maxTextWidth = radiusOfCanvas - WHEEL_CONFIG.TEXT_MARGIN;
    const truncatedText = truncateText(context, text, maxTextWidth);

    context.lineWidth = WHEEL_CONFIG.BORDER_WIDTH;
    context.strokeStyle = WHEEL_CONFIG.BORDER_COLOR;
    context.strokeText(truncatedText, radiusOfCanvas - 10, 5);

    context.fillText(truncatedText, radiusOfCanvas - 10, 5);
    context.restore();
  }

  function truncateText(
    context: CanvasRenderingContext2D,
    text: string,
    maxWidth: number,
  ): string {
    let ellipsis = '...';
    let textWidth = context.measureText(text).width;
    let ellipsisWidth = context.measureText(ellipsis).width;
    if (textWidth <= maxWidth) {
      return text;
    }
    while (text.length > 0 && textWidth + ellipsisWidth > maxWidth) {
      text = text.slice(0, -1);
      textWidth = context.measureText(text).width;
    }
    return text + ellipsis;
  }

  function drawPointer(radiusOfCanvas: number): void {
    if (!context) return;
    context.fillStyle = WHEEL_CONFIG.WHEEL_ACCENT_COLOR;
    context.beginPath();
    context.moveTo(radiusOfCanvas - WHEEL_CONFIG.POINTER_WIDTH / 2, 0);
    context.lineTo(radiusOfCanvas + WHEEL_CONFIG.POINTER_WIDTH / 2, 0);
    context.lineTo(radiusOfCanvas, WHEEL_CONFIG.POINTER_HEIGHT);
    context.closePath();
    context.fill();
    context.lineWidth = WHEEL_CONFIG.BORDER_WIDTH;
    context.strokeStyle = WHEEL_CONFIG.BORDER_COLOR;
    context.stroke();
  }

  function drawCenterCircle(radiusOfCanvas: number): void {
    if (!context) return;
    const radius = WHEEL_CONFIG.CENTER_CIRCLE_RADIUS;
    context.beginPath();
    context.arc(radiusOfCanvas, canvas.height / 2, radius, 0, Math.PI * 2);
    context.fillStyle = WHEEL_CONFIG.WHEEL_ACCENT_COLOR;
    context.fill();
    context.lineWidth = WHEEL_CONFIG.BORDER_WIDTH;
    context.strokeStyle = WHEEL_CONFIG.BORDER_COLOR;
    context.stroke();
  }

  function getRandomColor(): string {
    return `#${Math.floor(Math.random() * WHEEL_CONFIG.MAX_COLOR_VALUE)
      .toString(16)
      .padStart(6, '0')}`;
  }

  function spinWheel(customDuration: number = duration): void {
    if (!isSpinning) {
      isSpinning = true;

      const totalRotation = Math.PI * customDuration * WHEEL_CONFIG.TURN_RATIO;
      const maxVelocity =
        totalRotation / (customDuration * WHEEL_CONFIG.DECELERATION_RATIO);

      const startTime = Date.now();
      animateWheel(startTime, customDuration, maxVelocity);
    }
  }

  function animateWheel(
    startTime: number,
    spinDuration: number,
    maxVelocity: number,
  ): void {
    const elapsed = (Date.now() - startTime) / 1000;

    if (elapsed < spinDuration) {
      const progress = elapsed / spinDuration;
      const easedProgress = easeOutQuad(progress);

      startAngle += maxVelocity * (1 - easedProgress);
      requestAnimationFrame(() =>
        animateWheel(startTime, spinDuration, maxVelocity),
      );
    } else {
      isSpinning = false;

      const pickedOption = getPickedOption();
      onSpinEnd(pickedOption);
    }

    drawWheel();
    onUpdate(getPickedOption().title);
  }

  function easeOutQuad(t: number): number {
    return 1 - (1 - t) * (1 - t);
  }

  function getPickedOption(): OptionData {
    let pointerAngle = (-Math.PI / 2 - startAngle) % (Math.PI * 2);
    if (pointerAngle < 0) pointerAngle += Math.PI * 2;
    let currentAngle = 0;

    for (const option of options) {
      const sliceAngle = (option.weight / totalWeight) * (Math.PI * 2);
      if (
        pointerAngle >= currentAngle &&
        pointerAngle < currentAngle + sliceAngle
      ) {
        return option;
      }
      currentAngle += sliceAngle;
    }

    return options[0];
  }
}
