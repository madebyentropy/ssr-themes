import {
  themeOptions,
  type ThemeValue,
} from '@/components/home/home-config';
import {ThemeTile} from '@/components/home/theme-tile';
import {Card, CardContent} from '@/components/ui/card';

type ThemePickerCardProps = {
  activeTheme: ThemeValue;
  systemNote: string;
  onSelect: (value: ThemeValue) => void;
};

function ThemePickerCard({
  activeTheme,
  systemNote,
  onSelect,
}: ThemePickerCardProps) {
  return (
    <Card className="min-w-0 border-border/60 bg-card/70 backdrop-blur">
      <CardContent>
        <div className="grid gap-3 sm:grid-cols-2">
          {themeOptions.map(option => (
            <ThemeTile
              key={option.value}
              option={option}
              note={
                option.value === 'system'
                  ? systemNote
                  : option.note
              }
              isActive={activeTheme === option.value}
              onSelect={onSelect}
            />
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

export {ThemePickerCard};
