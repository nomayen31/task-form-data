import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Release, ReleaseStatus } from '@prisma/client'; 
import { UpdateStep1Dto } from './dto/update-step1.dto';
import { UpdateStep2Dto } from './dto/update-step2.dto';
import { UpdateStep3Dto } from './dto/update-step3.dto';
import { UpdateStep4Dto } from './dto/update-step4.dto';

@Injectable()
export class ReleasesService {
  constructor(private prisma: PrismaService) {}

  /**
   * Creates a new Release entry in DRAFT status for a user.
   */
async createRelease(userId: string): Promise<any> {
    return this.prisma.release.create({
      data: {
        userId,
        status: 'DRAFT',
        currentStep: 1,
        artistName: 'Temporary Artist Name',
        artistEmail: 'temp@example.com',
        releaseDate: new Date(),
        releaseTitle: 'Untitled Release',
        typeOfRelease: 'SINGLE',
      },
    });
  }

  /**
   * Updates Release information for Step 1.
   */
  async updateStep1(id: string, step1Data: UpdateStep1Dto): Promise<Release> {
    const release = await this.prisma.release.findUnique({ where: { id } });
    if (!release) throw new NotFoundException(`Release with ID ${id} not found`);

    return this.prisma.release.update({
      where: { id },
      data: {
        ...step1Data,
        currentStep: 1,
        status: ReleaseStatus.STEP_1_COMPLETED,
      },
    });
  }

  /**
   * Updates Release information for Step 2.
   */
  async updateStep2(id: string, step2Data: UpdateStep2Dto): Promise<Release> {
    const release = await this.prisma.release.findUnique({ where: { id } });
    if (!release) throw new NotFoundException(`Release with ID ${id} not found`);

    return this.prisma.release.update({
      where: { id },
      data: { 
        ...step2Data, 
        currentStep: 2,
        status: ReleaseStatus.STEP_2_COMPLETED,
      },
    });
  }

  /**
   * Updates Release information for Step 3.
   */
  async updateStep3(id: string, step3Data: UpdateStep3Dto): Promise<Release> {
    const release = await this.prisma.release.findUnique({ where: { id } });
    if (!release) throw new NotFoundException(`Release with ID ${id} not found`);

    return this.prisma.release.update({
      where: { id },
      data: { 
        ...step3Data, 
        currentStep: 3,
        status: ReleaseStatus.STEP_3_COMPLETED,
      },
    });
  }

  /**
   * Updates Release information for Step 4 (Songs and Contributors) within a transaction.
   */
  async updateStep4(releaseId: string, data: UpdateStep4Dto): Promise<Release> {
    return this.prisma.$transaction(async (tx) => {
      const release = await tx.release.findUnique({
        where: { id: releaseId },
        include: { songs: { include: { contributors: true } } },
      });
      
      if (!release) {
        throw new NotFoundException('Release not found');
      }

      // Delete existing songs and contributors
      if (release.songs.length > 0) {
        // Delete contributors first due to foreign key constraints
        await tx.contributor.deleteMany({
          where: { 
            songId: { 
              in: release.songs.map(s => s.id) 
            } 
          }
        });
        
        // Then delete songs
        await tx.song.deleteMany({ 
          where: { releaseId } 
        });
      }

      // Validate and create new songs with contributors
      for (const songData of data.songs) {
        const totalPercentage = songData.contributors.reduce(
          (sum, contributor) => sum + contributor.percentage, 
          0
        );

        // Use practical tolerance for floating point arithmetic
        if (Math.abs(totalPercentage - 100) > 0.01) {
          throw new BadRequestException(
            `Total percentage for song "${songData.songTitle}" must equal 100%. Current: ${totalPercentage}%`
          );
        }

        const song = await tx.song.create({
          data: {
            songTitle: songData.songTitle,
            iswcCode: songData.iswcCode,
            songReleaseDate: songData.songReleaseDate,
            recordingArtists: songData.recordingArtists,
            recordLabel: songData.recordLabel,
            recordLabelAttorney: songData.recordLabelAttorney,
            releaseId,
          },
        });

        // Create contributors
        if (songData.contributors.length > 0) {
          const contributorsData = songData.contributors.map(contributor => ({
            ...contributor,
            songId: song.id,
          }));
          
          await tx.contributor.createMany({
            data: contributorsData
          });
        }
      }

      // Update release status
      return tx.release.update({
        where: { id: releaseId },
        data: {
          currentStep: 4,
          status: ReleaseStatus.STEP_4_COMPLETED,
        },
      });
    });
  }

  /**
   * Final step to formally submit the release.
   */
  async submitRelease(id: string): Promise<Release> {
    const release = await this.prisma.release.findUnique({ 
      where: { id },
      include: { songs: { include: { contributors: true } } }
    });
    
    if (!release) {
      throw new NotFoundException(`Release with ID ${id} not found`);
    }

    // Validate that all steps are completed and there's at least one song
    if (release.currentStep < 4) {
      throw new BadRequestException('Please complete all steps before submitting');
    }

    if (!release.songs || release.songs.length === 0) {
      throw new BadRequestException('At least one song is required before submitting');
    }

    return this.prisma.release.update({
      where: { id },
      data: { 
        status: ReleaseStatus.SUBMITTED, 
        submittedAt: new Date(),
      },
    });
  }

  /**
   * Retrieves a single release with nested songs and contributors.
   */
  async getRelease(id: string): Promise<any> {
    const release = await this.prisma.release.findUnique({
      where: { id },
      include: { 
        songs: { 
          include: { 
            contributors: true 
          } 
        } 
      },
    });
    
    if (!release) {
      throw new NotFoundException(`Release with ID ${id} not found`);
    }
    
    return release;
  }

  /**
   * Retrieves all releases for a specific user.
   */
  async getUserReleases(userId: string): Promise<any[]> {
    return this.prisma.release.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
      include: {
        songs: {
          include: {
            contributors: true,
          },
        },
      },
    });
  }

  /**
   * Deletes a release and its related data (cascading delete).
   */
  async deleteRelease(id: string): Promise<Release> {
    const release = await this.prisma.release.findUnique({ 
      where: { id } 
    });
    
    if (!release) {
      throw new NotFoundException(`Release with ID ${id} not found`);
    }

    return this.prisma.release.delete({ 
      where: { id } 
    });
  }

  /**
   * Gets essential status information for a release.
   */
  async getReleaseStatus(id: string): Promise<any> {
    const release = await this.prisma.release.findUnique({
      where: { id },
      select: {
        id: true,
        status: true,
        currentStep: true,
        createdAt: true,
        updatedAt: true,
        releaseTitle: true,
        artistName: true,
      },
    });
    
    if (!release) {
      throw new NotFoundException(`Release with ID ${id} not found`);
    }
    
    return release;
  }
}