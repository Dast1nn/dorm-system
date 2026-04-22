import LockRoundedIcon from '@mui/icons-material/LockRounded';
import { LoadingButton } from '@mui/lab';
import {
  Alert,
  Button,
  Chip,
  FormControlLabel,
  Grid,
  Stack,
  Switch,
  TextField,
  Typography,
} from '@mui/material';
import { useEffect, useState } from 'react';
import { PageHeader } from '../components/PageHeader';
import { SectionCard } from '../components/SectionCard';
import { registrationSettingsService } from '../services/registration-settings.service';
import { useUiStore } from '../store/uiStore';
import type { DormRegistrationSettingsPayload, MealType } from '../types';
import { createDefaultMealOptions, getTodayDateInputValue, MEAL_TYPES } from '../utils/constants';
import { formatMealType } from '../utils/format';
import { getErrorMessage } from '../utils/http';

const defaultSettingsForm = (): DormRegistrationSettingsPayload => ({
  startDate: getTodayDateInputValue(),
  endDate: getTodayDateInputValue(),
  mealOptions: createDefaultMealOptions(),
});

export const RegistrationSettingsPage = () => {
  const showSnackbar = useUiStore((state) => state.showSnackbar);
  const [form, setForm] = useState<DormRegistrationSettingsPayload>(defaultSettingsForm);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [locked, setLocked] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadSettings = async () => {
      setLoading(true);

      try {
        const response = await registrationSettingsService.getSettings();

        if (response) {
          setForm({
            endDate: response.endDate,
            mealOptions: response.mealOptions,
            startDate: response.startDate,
          });
          setLocked(true);
        }

        setError(null);
      } catch (loadError) {
        setError(getErrorMessage(loadError, 'Unable to load registration settings.'));
      } finally {
        setLoading(false);
      }
    };

    void loadSettings();
  }, []);

  const handleMealOptionChange = (
    mealType: MealType,
    field: 'available' | 'includedInPrice',
    value: boolean,
  ) => {
    setForm((current) => ({
      ...current,
      mealOptions: current.mealOptions.map((mealOption) =>
        mealOption.mealType === mealType
          ? {
              ...mealOption,
              [field]: value,
              ...(field === 'available' && !value ? { includedInPrice: false } : {}),
            }
          : mealOption,
      ),
    }));
  };

  const handleSave = async () => {
    setSaving(true);

    try {
      const response = await registrationSettingsService.updateSettings(form);
      setForm({
        endDate: response.endDate,
        mealOptions: response.mealOptions,
        startDate: response.startDate,
      });
      setLocked(true);
      showSnackbar('Registration settings saved. Editing is now locked.', 'success');
    } catch (saveError) {
      showSnackbar(getErrorMessage(saveError, 'Unable to save registration settings.'), 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <Stack spacing={3}>
      <PageHeader
        title="Registration Settings"
        subtitle="Lead admins can configure the registration window and meal availability once. The form becomes read-only after it is saved."
        actions={
          locked ? (
            <Chip color="warning" icon={<LockRoundedIcon />} label="Locked after save" variant="outlined" />
          ) : null
        }
      />

      {error ? <Alert severity="error">{error}</Alert> : null}
      {locked ? (
        <Alert severity="info">
          Existing registration settings were found, so editing is disabled to match the one-time configuration rule.
        </Alert>
      ) : null}

      <SectionCard
        subtitle="Configure the date range and decide which meals are available or included in room pricing."
        title="Dorm registration window"
      >
        <Stack spacing={3}>
          <Grid container spacing={2}>
            <Grid item md={6} xs={12}>
              <TextField
                disabled={locked || loading}
                fullWidth
                label="Start Date"
                onChange={(event) => setForm((current) => ({ ...current, startDate: event.target.value }))}
                type="date"
                value={form.startDate}
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
            <Grid item md={6} xs={12}>
              <TextField
                disabled={locked || loading}
                fullWidth
                label="End Date"
                onChange={(event) => setForm((current) => ({ ...current, endDate: event.target.value }))}
                type="date"
                value={form.endDate}
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
          </Grid>

          <Grid container spacing={2}>
            {MEAL_TYPES.map((mealType) => {
              const option = form.mealOptions.find((item) => item.mealType === mealType) ?? {
                available: false,
                includedInPrice: false,
                mealType,
              };

              return (
                <Grid item key={mealType} md={4} xs={12}>
                  <Stack
                    spacing={1.5}
                    sx={{
                      border: '1px solid rgba(148, 163, 184, 0.16)',
                      borderRadius: 4,
                      p: 2.5,
                    }}
                  >
                    <Typography variant="h6">{formatMealType(mealType)}</Typography>
                    <FormControlLabel
                      control={
                        <Switch
                          checked={option.available}
                          disabled={locked || loading}
                          onChange={(_, checked) => handleMealOptionChange(mealType, 'available', checked)}
                        />
                      }
                      label="Available"
                    />
                    <FormControlLabel
                      control={
                        <Switch
                          checked={option.includedInPrice}
                          disabled={locked || loading || !option.available}
                          onChange={(_, checked) => handleMealOptionChange(mealType, 'includedInPrice', checked)}
                        />
                      }
                      label="Included in price"
                    />
                  </Stack>
                </Grid>
              );
            })}
          </Grid>

          <Stack direction="row" justifyContent="flex-end" spacing={1.5}>
            <Button disabled={locked || loading} onClick={() => setForm(defaultSettingsForm())} variant="outlined">
              Reset
            </Button>
            <LoadingButton disabled={locked || loading} loading={saving} onClick={handleSave} variant="contained">
              Save and lock
            </LoadingButton>
          </Stack>
        </Stack>
      </SectionCard>
    </Stack>
  );
};
