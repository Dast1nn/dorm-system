import { Alert, FormControlLabel, Grid, Stack, Switch, TextField, Typography } from '@mui/material';
import { useEffect, useMemo, useState } from 'react';
import { PageHeader } from '../components/PageHeader';
import { SectionCard } from '../components/SectionCard';
import { mealRulesService } from '../services/meal-rules.service';
import { useAuthStore } from '../store/authStore';
import { useUiStore } from '../store/uiStore';
import type { MealRegistrationRule, MealType } from '../types';
import { getTodayDateInputValue, MEAL_TYPES } from '../utils/constants';
import { formatMealType } from '../utils/format';
import { getErrorMessage } from '../utils/http';

export const MealRulesPage = () => {
  const role = useAuthStore((state) => state.role);
  const showSnackbar = useUiStore((state) => state.showSnackbar);
  const [rules, setRules] = useState<MealRegistrationRule[]>([]);
  const [loading, setLoading] = useState(true);
  const [updatingMealType, setUpdatingMealType] = useState<MealType | null>(null);
  const [selectedDate, setSelectedDate] = useState(getTodayDateInputValue());
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadRules = async () => {
      setLoading(true);

      try {
        const response = await mealRulesService.getRulesByDate(selectedDate);
        setRules(response);
        setError(null);
      } catch (loadError) {
        setError(getErrorMessage(loadError, 'Unable to load meal rules.'));
      } finally {
        setLoading(false);
      }
    };

    void loadRules();
  }, [selectedDate]);

  const rulesMap = useMemo(() => new Map(rules.map((rule) => [rule.mealType, rule])), [rules]);

  const getScopeLabel = (rule: MealRegistrationRule | undefined) => {
    if (rule) {
      return rule.genderScope === 'MALE' ? 'Male dorm scope' : 'Female dorm scope';
    }

    if (role === 'BOYS_ADMIN') {
      return 'Male dorm scope';
    }

    if (role === 'GIRLS_ADMIN') {
      return 'Female dorm scope';
    }

    return 'Lead admin scope';
  };

  const handleToggle = async (mealType: MealType, active: boolean) => {
    setUpdatingMealType(mealType);

    try {
      const updatedRule = await mealRulesService.toggleMeal({
        active,
        mealType,
        registrationDate: selectedDate,
      });
      setRules((current) => {
        const filtered = current.filter((rule) => rule.mealType !== mealType);
        return [...filtered, updatedRule];
      });
      showSnackbar(`${formatMealType(mealType)} rule updated successfully.`, 'success');
    } catch (toggleError) {
      showSnackbar(getErrorMessage(toggleError, 'Unable to update meal rule.'), 'error');
    } finally {
      setUpdatingMealType(null);
    }
  };

  return (
    <Stack spacing={3}>
      <PageHeader
        title="Meal Rules"
        subtitle="Select a date and toggle whether breakfast, lunch, or dinner registration is active for that day."
      />

      {error ? <Alert severity="error">{error}</Alert> : null}

      <SectionCard title="Daily meal registration rules">
        <Stack spacing={3}>
          <TextField
            label="Registration Date"
            onChange={(event) => setSelectedDate(event.target.value)}
            type="date"
            value={selectedDate}
            InputLabelProps={{ shrink: true }}
          />

          {loading ? (
            <Alert severity="info">Loading meal rules...</Alert>
          ) : (
            <Grid container spacing={2}>
              {MEAL_TYPES.map((mealType) => {
                const rule = rulesMap.get(mealType);
                const active = Boolean(rule?.active);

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
                      <Typography color="text.secondary" variant="body2">
                        {getScopeLabel(rule)}
                      </Typography>
                      <FormControlLabel
                        control={
                          <Switch
                            checked={active}
                            disabled={updatingMealType === mealType}
                            onChange={(_, checked) => handleToggle(mealType, checked)}
                          />
                        }
                        label={active ? 'Enabled' : 'Disabled'}
                      />
                    </Stack>
                  </Grid>
                );
              })}
            </Grid>
          )}
        </Stack>
      </SectionCard>
    </Stack>
  );
};
