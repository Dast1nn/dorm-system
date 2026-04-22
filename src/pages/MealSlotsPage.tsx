import EditRoundedIcon from '@mui/icons-material/EditRounded';
import { LoadingButton } from '@mui/lab';
import {
  Alert,
  Button,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  Grid,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  Switch,
  TextField,
} from '@mui/material';
import { useEffect, useMemo, useState } from 'react';
import { PageHeader } from '../components/PageHeader';
import { SectionCard } from '../components/SectionCard';
import { SimpleTable, type TableColumn } from '../components/SimpleTable';
import { mealSlotsService } from '../services/meal-slots.service';
import { useUiStore } from '../store/uiStore';
import type { MealSlot, MealSlotBatchPayload, MealSlotUpdatePayload, MealType } from '../types';
import { getTodayDateInputValue, MEAL_TYPES } from '../utils/constants';
import { formatMealType, formatTimeRange } from '../utils/format';
import { getErrorMessage } from '../utils/http';

const defaultBatchForm = (): MealSlotBatchPayload => ({
  capacity: 30,
  durationMinutes: 20,
  mealType: 'BREAKFAST',
  slotCount: 4,
  slotDate: getTodayDateInputValue(),
  startTime: '08:00',
});

const defaultEditForm: MealSlotUpdatePayload = {
  startTime: '',
  endTime: '',
  capacity: 0,
  active: true,
};

export const MealSlotsPage = () => {
  const showSnackbar = useUiStore((state) => state.showSnackbar);
  const [slots, setSlots] = useState<MealSlot[]>([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [updatingSlotId, setUpdatingSlotId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [filters, setFilters] = useState({
    mealType: 'BREAKFAST' as MealType,
    slotDate: getTodayDateInputValue(),
  });
  const [batchForm, setBatchForm] = useState<MealSlotBatchPayload>(defaultBatchForm);
  const [editingSlot, setEditingSlot] = useState<MealSlot | null>(null);
  const [editForm, setEditForm] = useState<MealSlotUpdatePayload>(defaultEditForm);

  const loadSlots = async (slotDate: string, mealType: MealType) => {
    setLoading(true);

    try {
      const response = await mealSlotsService.getSlotsByDate(slotDate, mealType);
      setSlots(response);
      setError(null);
    } catch (loadError) {
      setError(getErrorMessage(loadError, 'Unable to load meal slots.'));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadSlots(filters.slotDate, filters.mealType);
  }, [filters.mealType, filters.slotDate]);

  const columns = useMemo<TableColumn<MealSlot>[]>(
    () => [
      {
        id: 'time',
        label: 'Time Range',
        render: (slot) => formatTimeRange(slot.startTime, slot.endTime),
      },
      {
        id: 'places',
        label: 'Free Places',
        render: (slot) => String(slot.freePlaces),
      },
      {
        id: 'availability',
        label: 'Availability',
        render: (slot) => (
          <Chip
            color={slot.available ? 'success' : 'warning'}
            label={slot.available ? 'Available' : 'Full / closed'}
            size="small"
            variant={slot.available ? 'filled' : 'outlined'}
          />
        ),
      },
      {
        id: 'active',
        label: 'Active',
        render: (slot) => (
          <Switch
            checked={slot.active}
            disabled={updatingSlotId === slot.id}
            onChange={async (_, checked) => {
              setUpdatingSlotId(slot.id);

              try {
                const updated = await mealSlotsService.updateSlot(slot.id, { active: checked });
                setSlots((current) => current.map((item) => (item.id === updated.id ? updated : item)));
                showSnackbar('Slot status updated successfully.', 'success');
              } catch (updateError) {
                showSnackbar(getErrorMessage(updateError, 'Unable to update slot status.'), 'error');
              } finally {
                setUpdatingSlotId(null);
              }
            }}
          />
        ),
      },
      {
        id: 'actions',
        label: 'Actions',
        align: 'right',
        render: (slot) => (
          <Button
            onClick={() => {
              setEditingSlot(slot);
              setEditForm({
                active: slot.active,
                capacity: slot.freePlaces,
                endTime: slot.endTime,
                startTime: slot.startTime,
              });
            }}
            startIcon={<EditRoundedIcon />}
            variant="outlined"
          >
            Edit
          </Button>
        ),
      },
    ],
    [showSnackbar, updatingSlotId],
  );

  const handleCreateBatch = async () => {
    setCreating(true);

    try {
      await mealSlotsService.createBatchSlots(batchForm);
      setFilters({
        mealType: batchForm.mealType,
        slotDate: batchForm.slotDate,
      });
      showSnackbar('Meal slots created successfully.', 'success');
      await loadSlots(batchForm.slotDate, batchForm.mealType);
    } catch (createError) {
      showSnackbar(getErrorMessage(createError, 'Unable to create meal slots.'), 'error');
    } finally {
      setCreating(false);
    }
  };

  const handleUpdateSlot = async () => {
    if (!editingSlot) {
      return;
    }

    setUpdatingSlotId(editingSlot.id);

    try {
      const updated = await mealSlotsService.updateSlot(editingSlot.id, editForm);
      setSlots((current) => current.map((slot) => (slot.id === updated.id ? updated : slot)));
      showSnackbar('Meal slot updated successfully.', 'success');
      setEditingSlot(null);
    } catch (updateError) {
      showSnackbar(getErrorMessage(updateError, 'Unable to update meal slot.'), 'error');
    } finally {
      setUpdatingSlotId(null);
    }
  };

  return (
    <Stack spacing={3}>
      <PageHeader
        title="Meal Slots"
        subtitle="Batch create meal times, filter by date and meal type, and update capacity or active status without duplicating API logic."
      />

      {error ? <Alert severity="error">{error}</Alert> : null}

      <Grid container spacing={3}>
        <Grid item lg={4} xs={12}>
          <SectionCard title="Batch create slots">
            <Stack spacing={2}>
              <TextField
                fullWidth
                label="Date"
                onChange={(event) => setBatchForm((current) => ({ ...current, slotDate: event.target.value }))}
                type="date"
                value={batchForm.slotDate}
                InputLabelProps={{ shrink: true }}
              />
              <FormControl fullWidth>
                <InputLabel id="slot-meal-type-label">Meal Type</InputLabel>
                <Select
                  label="Meal Type"
                  labelId="slot-meal-type-label"
                  onChange={(event) => setBatchForm((current) => ({ ...current, mealType: event.target.value as MealType }))}
                  value={batchForm.mealType}
                >
                  {MEAL_TYPES.map((mealType) => (
                    <MenuItem key={mealType} value={mealType}>
                      {formatMealType(mealType)}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
              <TextField
                fullWidth
                label="Start Time"
                onChange={(event) => setBatchForm((current) => ({ ...current, startTime: event.target.value }))}
                type="time"
                value={batchForm.startTime}
                InputLabelProps={{ shrink: true }}
              />
              <Grid container spacing={2}>
                <Grid item sm={4} xs={12}>
                  <TextField
                    fullWidth
                    label="Count"
                    onChange={(event) => setBatchForm((current) => ({ ...current, slotCount: Number(event.target.value) }))}
                    type="number"
                    value={batchForm.slotCount}
                  />
                </Grid>
                <Grid item sm={4} xs={12}>
                  <TextField
                    fullWidth
                    label="Duration"
                    onChange={(event) =>
                      setBatchForm((current) => ({ ...current, durationMinutes: Number(event.target.value) }))
                    }
                    type="number"
                    value={batchForm.durationMinutes}
                  />
                </Grid>
                <Grid item sm={4} xs={12}>
                  <TextField
                    fullWidth
                    label="Capacity"
                    onChange={(event) => setBatchForm((current) => ({ ...current, capacity: Number(event.target.value) }))}
                    type="number"
                    value={batchForm.capacity}
                  />
                </Grid>
              </Grid>

              <LoadingButton loading={creating} onClick={handleCreateBatch} variant="contained">
                Create batch
              </LoadingButton>
            </Stack>
          </SectionCard>
        </Grid>

        <Grid item lg={8} xs={12}>
          <SectionCard
            subtitle="Filter the operational slots by date and meal type. Active toggles are applied directly with the centralized service."
            title="Current slots"
          >
            <Stack spacing={2.5}>
              <Grid container spacing={2}>
                <Grid item md={6} xs={12}>
                  <TextField
                    fullWidth
                    label="Slot Date"
                    onChange={(event) => setFilters((current) => ({ ...current, slotDate: event.target.value }))}
                    type="date"
                    value={filters.slotDate}
                    InputLabelProps={{ shrink: true }}
                  />
                </Grid>
                <Grid item md={6} xs={12}>
                  <FormControl fullWidth>
                    <InputLabel id="slot-filter-meal-type-label">Meal Type</InputLabel>
                    <Select
                      label="Meal Type"
                      labelId="slot-filter-meal-type-label"
                      onChange={(event) => setFilters((current) => ({ ...current, mealType: event.target.value as MealType }))}
                      value={filters.mealType}
                    >
                      {MEAL_TYPES.map((mealType) => (
                        <MenuItem key={mealType} value={mealType}>
                          {formatMealType(mealType)}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>
              </Grid>

              <SimpleTable
                columns={columns}
                emptyMessage="No slots available for the selected date and meal."
                getRowKey={(slot) => slot.id}
                loading={loading}
                rows={slots}
              />
            </Stack>
          </SectionCard>
        </Grid>
      </Grid>

      <Dialog maxWidth="sm" onClose={() => setEditingSlot(null)} open={Boolean(editingSlot)} fullWidth>
        <DialogTitle>Edit Meal Slot</DialogTitle>
        <DialogContent dividers>
          <Stack spacing={2}>
            <TextField
              fullWidth
              label="Start Time"
              onChange={(event) => setEditForm((current) => ({ ...current, startTime: event.target.value }))}
              type="time"
              value={editForm.startTime ?? ''}
              InputLabelProps={{ shrink: true }}
            />
            <TextField
              fullWidth
              label="End Time"
              onChange={(event) => setEditForm((current) => ({ ...current, endTime: event.target.value }))}
              type="time"
              value={editForm.endTime ?? ''}
              InputLabelProps={{ shrink: true }}
            />
            <TextField
              fullWidth
              label="Capacity"
              onChange={(event) => setEditForm((current) => ({ ...current, capacity: Number(event.target.value) }))}
              type="number"
              value={editForm.capacity ?? 0}
            />
            <Stack alignItems="center" direction="row" justifyContent="space-between">
              <span>Active</span>
              <Switch
                checked={Boolean(editForm.active)}
                onChange={(_, checked) => setEditForm((current) => ({ ...current, active: checked }))}
              />
            </Stack>
          </Stack>
        </DialogContent>
        <DialogActions sx={{ px: 3, py: 2 }}>
          <Button onClick={() => setEditingSlot(null)} variant="outlined">
            Cancel
          </Button>
          <LoadingButton loading={updatingSlotId === editingSlot?.id} onClick={handleUpdateSlot} variant="contained">
            Save slot
          </LoadingButton>
        </DialogActions>
      </Dialog>
    </Stack>
  );
};
