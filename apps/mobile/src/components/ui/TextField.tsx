import React from 'react';
import { TextInput, View, type TextInputProps } from 'react-native';
import { Control, Controller, FieldValues, Path } from 'react-hook-form';
import { Typography } from './Typography';
import { Icon, type IconName } from './Icon';
import { palette } from '../../theme/tokens';
import { cn } from '../../lib/cn';

interface BaseProps extends Omit<TextInputProps, 'style'> {
  label?: string;
  hint?: string;
  error?: string;
  icon?: IconName;
}

/** Minimalist light-glass input matching the onboarding form. */
function FieldShell({ label, hint, error, icon, ...inputProps }: BaseProps) {
  return (
    <View className="gap-2">
      {(label || hint) && (
        <View className="flex-row justify-between items-end">
          {label ? <Typography variant="label" className="text-ink/70 normal-case tracking-normal">{label}</Typography> : <View />}
          {hint ? <Typography variant="caption" className="text-ink/40 uppercase">{hint}</Typography> : null}
        </View>
      )}
      <View
        className={cn(
          'flex-row items-center gap-2 rounded-md bg-white px-4 py-3.5 border',
          error ? 'border-error/60' : 'border-ivory-dim',
        )}
      >
        <TextInput
          placeholderTextColor="rgba(26,28,28,0.35)"
          className="flex-1 font-body text-body-md text-ink"
          {...inputProps}
        />
        {icon ? <Icon name={icon} size={20} color={palette.ink} /> : null}
      </View>
      {error ? (
        <Typography variant="caption" className="text-error">
          {error}
        </Typography>
      ) : null}
    </View>
  );
}

export function TextField(props: BaseProps) {
  return <FieldShell {...props} />;
}

/** React Hook Form-bound variant. */
interface ControlledProps<T extends FieldValues> extends BaseProps {
  control: Control<T>;
  name: Path<T>;
}

export function ControlledTextField<T extends FieldValues>({
  control,
  name,
  ...rest
}: ControlledProps<T>) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field: { value, onChange, onBlur }, fieldState }) => (
        <FieldShell
          {...rest}
          value={value as string}
          onChangeText={onChange}
          onBlur={onBlur}
          error={fieldState.error?.message}
        />
      )}
    />
  );
}
