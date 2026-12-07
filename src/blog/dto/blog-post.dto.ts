import { Type } from 'class-transformer';
import {
  IsArray,
  IsBoolean,
  IsIn,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Matches,
  Max,
  MaxLength,
  Min,
  ValidateNested,
} from 'class-validator';
import {
  BLOG_CATEGORIES,
  BLOG_LEVELS,
  RELATED_APP_IDS,
} from '../blog-content.util';

export class BlogSectionDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(200)
  heading: string;

  @IsArray()
  @IsString({ each: true })
  paragraphs: string[];

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  bullets?: string[];

  @IsOptional()
  @IsString()
  @MaxLength(2000)
  callout?: string;
}

export class CreateBlogPostDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(220)
  title: string;

  @IsOptional()
  @IsString()
  @MaxLength(160)
  @Matches(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, {
    message: 'slug chỉ gồm chữ thường không dấu, số và dấu gạch ngang',
  })
  slug?: string;

  @IsOptional()
  @IsString()
  @MaxLength(360)
  subtitle?: string;

  @IsString()
  @IsIn([...BLOG_CATEGORIES])
  category: string;

  @IsOptional()
  @IsString()
  @IsIn([...BLOG_LEVELS])
  level?: string;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(60)
  readMinutes?: number;

  @IsOptional()
  @IsString()
  @MaxLength(16)
  accentIcon?: string;

  @IsOptional()
  @IsString()
  @MaxLength(512)
  coverImageUrl?: string;

  @IsOptional()
  @IsString()
  @IsIn([...RELATED_APP_IDS])
  relatedAppId?: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(1200)
  excerpt: string;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  keyTakeaways?: string[];

  @IsOptional()
  @IsString()
  @MaxLength(50000)
  contentMarkdown?: string;

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => BlogSectionDto)
  sections?: BlogSectionDto[];

  @IsOptional()
  @IsString()
  @IsIn(['draft', 'published'])
  status?: 'draft' | 'published';

  @IsOptional()
  @IsBoolean()
  featured?: boolean;
}

export class UpdateBlogPostDto {
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  @MaxLength(220)
  title?: string;

  @IsOptional()
  @IsString()
  @MaxLength(160)
  @Matches(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, {
    message: 'slug chỉ gồm chữ thường không dấu, số và dấu gạch ngang',
  })
  slug?: string;

  @IsOptional()
  @IsString()
  @MaxLength(360)
  subtitle?: string;

  @IsOptional()
  @IsString()
  @IsIn([...BLOG_CATEGORIES])
  category?: string;

  @IsOptional()
  @IsString()
  @IsIn([...BLOG_LEVELS])
  level?: string;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(60)
  readMinutes?: number;

  @IsOptional()
  @IsString()
  @MaxLength(16)
  accentIcon?: string;

  @IsOptional()
  @IsString()
  @MaxLength(512)
  coverImageUrl?: string | null;

  @IsOptional()
  @IsString()
  @IsIn([...RELATED_APP_IDS])
  relatedAppId?: string;

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  @MaxLength(1200)
  excerpt?: string;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  keyTakeaways?: string[];

  @IsOptional()
  @IsString()
  @MaxLength(50000)
  contentMarkdown?: string;

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => BlogSectionDto)
  sections?: BlogSectionDto[];

  @IsOptional()
  @IsString()
  @IsIn(['draft', 'published'])
  status?: 'draft' | 'published';

  @IsOptional()
  @IsBoolean()
  featured?: boolean;
}
