import React from 'react';
import { BasicComponent } from '../basic/BasicComponent';
import { Switch } from '../basic/Switch';
import { Checkbox, type CheckboxState } from '../basic/Checkbox';
import { RadioButton } from '../basic/RadioButton';
import { Slider } from '../basic/Slider';
import { ChevronRightIcon } from '../icons/MiuixIcons';

export interface ArrowPreferenceProps {
  title: React.ReactNode;
  summary?: React.ReactNode;
  startAction?: React.ReactNode;
  endText?: React.ReactNode;
  endActions?: React.ReactNode;
  disabled?: boolean;
  onClick?: () => void;
}

export const ArrowPreference: React.FC<ArrowPreferenceProps> = ({
  title,
  summary,
  startAction,
  endText,
  endActions,
  disabled = false,
  onClick,
}) => (
  <BasicComponent
    title={title}
    summary={summary}
    startAction={startAction}
    disabled={disabled}
    onClick={onClick}
    endActions={
      <>
        {endText && <span>{endText}</span>}
        {endActions}
        <ChevronRightIcon size={18} color="var(--miuix-on-surface-variant-actions)" />
      </>
    }
  />
);

export const SuperArrow = ArrowPreference;

export interface SwitchPreferenceProps {
  title: React.ReactNode;
  summary?: React.ReactNode;
  startAction?: React.ReactNode;
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  disabled?: boolean;
}

export const SwitchPreference: React.FC<SwitchPreferenceProps> = ({
  title,
  summary,
  startAction,
  checked,
  onCheckedChange,
  disabled = false,
}) => (
  <BasicComponent
    title={title}
    summary={summary}
    startAction={startAction}
    disabled={disabled}
    onClick={() => onCheckedChange(!checked)}
    endActions={
      <div onClick={(e) => e.stopPropagation()}>
        <Switch checked={checked} onCheckedChange={onCheckedChange} disabled={disabled} />
      </div>
    }
  />
);

export const SuperSwitch = SwitchPreference;

export interface CheckboxPreferenceProps {
  title: React.ReactNode;
  summary?: React.ReactNode;
  checked: CheckboxState;
  onCheckedChange: (checked: boolean) => void;
  checkboxLocation?: 'start' | 'end';
  disabled?: boolean;
}

export const CheckboxPreference: React.FC<CheckboxPreferenceProps> = ({
  title,
  summary,
  checked,
  onCheckedChange,
  checkboxLocation = 'start',
  disabled = false,
}) => {
  const box = (
    <div onClick={(e) => e.stopPropagation()}>
      <Checkbox state={checked} onStateChange={onCheckedChange} disabled={disabled} />
    </div>
  );

  return (
    <BasicComponent
      title={title}
      summary={summary}
      disabled={disabled}
      onClick={() => onCheckedChange(checked !== true)}
      startAction={checkboxLocation === 'start' ? box : undefined}
      endActions={checkboxLocation === 'end' ? box : undefined}
    />
  );
};

export const SuperCheckbox = CheckboxPreference;

export interface RadioButtonPreferenceProps {
  title: React.ReactNode;
  summary?: React.ReactNode;
  selected: boolean;
  onClick: () => void;
  radioLocation?: 'start' | 'end';
  disabled?: boolean;
}

export const RadioButtonPreference: React.FC<RadioButtonPreferenceProps> = ({
  title,
  summary,
  selected,
  onClick,
  radioLocation = 'start',
  disabled = false,
}) => {
  const radio = (
    <div onClick={(e) => e.stopPropagation()}>
      <RadioButton selected={selected} onClick={onClick} disabled={disabled} />
    </div>
  );

  return (
    <BasicComponent
      title={title}
      summary={summary}
      disabled={disabled}
      onClick={onClick}
      startAction={radioLocation === 'start' ? radio : undefined}
      endActions={radioLocation === 'end' ? radio : undefined}
    />
  );
};

export interface SliderPreferenceProps {
  title: React.ReactNode;
  summary?: React.ReactNode;
  value: number;
  onValueChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  showKeyPoints?: boolean;
  valueFormatter?: (value: number) => string;
  disabled?: boolean;
}

export const SliderPreference: React.FC<SliderPreferenceProps> = ({
  title,
  summary,
  value,
  onValueChange,
  min = 0,
  max = 100,
  step = 1,
  showKeyPoints = false,
  valueFormatter = (v) => String(Math.round(v)),
  disabled = false,
}) => (
  <BasicComponent
    title={title}
    summary={summary}
    disabled={disabled}
    endActions={
      <span style={{ fontVariantNumeric: 'tabular-nums', fontWeight: 500 }}>
        {valueFormatter(value)}
      </span>
    }
    bottomAction={
      <Slider
        value={value}
        onValueChange={onValueChange}
        min={min}
        max={max}
        step={step}
        showKeyPoints={showKeyPoints}
        disabled={disabled}
        height={26}
      />
    }
  />
);
