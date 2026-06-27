import { Controller, Get, Injectable, Module, UseGuards } from '@nestjs/common';
import type { Meditation } from '@ananta/types';
import { AuthModule } from '../auth/auth.module';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

/** Curated meditation catalog. Static for now; back with a CMS/DB later. */
const CATALOG: Meditation[] = [
  { id: 'med_1', title: 'Echoes of Stillness', subtitle: 'Journey', category: 'journey', durationMinutes: 15, coverUrl: null, audioUrl: null, isRecommended: true },
  { id: 'med_2', title: 'Breath Awareness', subtitle: 'Guided', category: 'guided_breathing', durationMinutes: 5, coverUrl: null, audioUrl: null, isRecommended: false },
  { id: 'med_3', title: 'Into Quiet Sleep', subtitle: 'Sleep', category: 'sleep', durationMinutes: 20, coverUrl: null, audioUrl: null, isRecommended: false },
  { id: 'med_4', title: 'Releasing the Day', subtitle: 'Stress', category: 'stress', durationMinutes: 10, coverUrl: null, audioUrl: null, isRecommended: false },
];

@Injectable()
export class MeditationService {
  list(): Meditation[] {
    return CATALOG;
  }
}

@Controller('meditations')
@UseGuards(JwtAuthGuard)
export class MeditationController {
  constructor(private readonly meditation: MeditationService) {}

  @Get()
  list() {
    return this.meditation.list();
  }
}

@Module({
  imports: [AuthModule],
  controllers: [MeditationController],
  providers: [MeditationService],
})
export class MeditationModule {}
