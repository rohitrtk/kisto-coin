import useSettingsStore from '@/store/settingsStore';
import type { APIResponse } from '@/types';
import { kToT, tToK } from '@/util';
import {
  Button,
  Form,
  Label,
  Modal,
  NumberField,
  ErrorMessage,
  Description,
} from '@heroui/react';
import { zodResolver } from '@hookform/resolvers/zod';
import { SettingsIcon } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { z } from 'zod';

const smallestSendableValue = tToK(1);

const settingsSchema = z.object({
  difficulty: z.number().positive('Must be greater than 0'),
  miningReward: z.number().gte(smallestSendableValue, {
    message: `Must be greater than ${smallestSendableValue} KISTOs`,
  }),
});
type SettingsForm = z.infer<typeof settingsSchema>;

const SettingsModal = () => {
  const [open, setOpen] = useState<boolean>(false);

  const difficulty = useSettingsStore((s) => s.difficulty);
  const setDifficulty = useSettingsStore((s) => s.setDifficulty);

  // Mining reward in TERRYs
  const miningReward = useSettingsStore((s) => s.miningReward);
  const setMiningReward = useSettingsStore((s) => s.setMiningReward);

  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<SettingsForm>({
    resolver: zodResolver(settingsSchema),
    defaultValues: {
      difficulty,
      miningReward: miningReward,
    },
    values: {
      difficulty,
      miningReward: miningReward,
    },
  });

  const fetchSettings = async () => {
    try {
      const res = await fetch(`${__API_URL__}/settings/`, {
        method: 'GET',
      });

      if (res.status === 200) {
        const { data } = (await res.json()) as APIResponse<SettingsForm>;

        setDifficulty(data.difficulty);
        setMiningReward(tToK(data.miningReward));
        reset();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const submitSettings = async (newSettings: Partial<SettingsForm>) => {
    try {
      const res = await fetch(`${__API_URL__}/settings/update`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newSettings),
      });
      if (res.status === 200) {
        const { data } = (await res.json()) as APIResponse<SettingsForm>;
        setDifficulty(data.difficulty);
        setMiningReward(tToK(data.miningReward));
      }
    } catch (err) {
      console.error(err);
    }
  };

  const onSubmit = ({
    difficulty: newDifficulty,
    miningReward: newMiningReward,
  }: SettingsForm) => {
    const newSettings: Partial<SettingsForm> = {};

    if (newDifficulty !== difficulty) {
      newSettings['difficulty'] = newDifficulty;
    }

    if (newMiningReward !== miningReward) {
      newSettings['miningReward'] = kToT(newMiningReward);
    }

    submitSettings(newSettings);
  };

  useEffect(() => {
    if (!open) {
      return;
    }

    fetchSettings();
  }, [open]);

  return (
    <Modal isOpen={open} onOpenChange={(open) => setOpen(open)}>
      <Button
        className="rounded-full w-8 h-8 transition-colors ease-in-out text-muted hover:text-foreground"
        variant="ghost"
      >
        <SettingsIcon size={18} />
      </Button>
      <Modal.Backdrop>
        <Modal.Container>
          <Modal.Dialog>
            <Form onSubmit={handleSubmit(onSubmit)}>
              <Modal.CloseTrigger />
              <Modal.Header>
                <Modal.Heading className="text-xl">Settings</Modal.Heading>
              </Modal.Header>
              <Modal.Body>
                <Controller
                  control={control}
                  name="difficulty"
                  render={({ field }) => (
                    <NumberField
                      value={field.value}
                      onChange={(value) => field.onChange(value)}
                    >
                      <Label>Difficulty</Label>
                      <NumberField.Group>
                        <NumberField.DecrementButton />
                        <NumberField.Input />
                        <NumberField.IncrementButton />
                      </NumberField.Group>
                      <Description>
                        Adjusts the speed at which a block is solved
                      </Description>
                    </NumberField>
                  )}
                />
                {errors.difficulty && (
                  <ErrorMessage>{errors.difficulty.message}</ErrorMessage>
                )}

                <Controller
                  control={control}
                  name="miningReward"
                  render={({ field }) => (
                    <NumberField
                      value={field.value}
                      onChange={(value) => field.onChange(value)}
                      className="mt-3"
                      formatOptions={{
                        style: 'decimal',
                        minimumFractionDigits: 0,
                        maximumFractionDigits: 5,
                      }}
                    >
                      <Label>Mining Reward</Label>
                      <NumberField.Group>
                        <NumberField.DecrementButton />
                        <NumberField.Input />
                        <NumberField.IncrementButton />
                      </NumberField.Group>
                      <Description>
                        Adjusts the reward given for mining a block
                      </Description>
                    </NumberField>
                  )}
                />
                {errors.miningReward && (
                  <ErrorMessage>{errors.miningReward.message}</ErrorMessage>
                )}

                <Button
                  variant="primary"
                  className="mt-12 w-full"
                  type="submit"
                >
                  Update
                </Button>
              </Modal.Body>
            </Form>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal>
  );
};

export default SettingsModal;
