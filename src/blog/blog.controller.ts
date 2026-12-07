import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { Throttle, ThrottlerGuard } from '@nestjs/throttler';
import { CurrentUser } from '../auth/current-user.decorator';
import { AdminOnly } from '../auth/roles.decorator';
import { User } from '../users/user.entity';
import { BlogService } from './blog.service';
import { CreateBlogPostDto, UpdateBlogPostDto } from './dto/blog-post.dto';

@Controller('blog')
export class BlogController {
  constructor(private readonly blogService: BlogService) {}

  @Get('posts')
  @UseGuards(ThrottlerGuard)
  @Throttle({ default: { limit: 120, ttl: 60_000 } })
  async listPublic(
    @Query('category') category?: string,
    @Query('search') search?: string,
    @Query('limit') limit?: string,
  ) {
    return this.blogService.listPublishedPosts({
      category,
      search,
      limit: limit ? Number(limit) : undefined,
    });
  }

  @Get('posts/:slug')
  @UseGuards(ThrottlerGuard)
  @Throttle({ default: { limit: 120, ttl: 60_000 } })
  async getPublicBySlug(@Param('slug') slug: string) {
    return this.blogService.getPublishedPostBySlug(slug);
  }

  @Get('admin/posts')
  @AdminOnly()
  async listAdmin(
    @Query('page') page?: string,
    @Query('limit') limit?: string,
    @Query('search') search?: string,
    @Query('category') category?: string,
    @Query('status') status?: string,
  ) {
    return this.blogService.adminListPosts({
      page: page ? Number(page) : undefined,
      limit: limit ? Number(limit) : undefined,
      search,
      category,
      status,
    });
  }

  @Get('admin/posts/:id')
  @AdminOnly()
  async getAdminPost(@Param('id', new ParseUUIDPipe()) id: string) {
    return this.blogService.adminGetPost(id);
  }

  @Post('admin/posts')
  @AdminOnly()
  async createPost(
    @Body() body: CreateBlogPostDto,
    @CurrentUser() actor: User,
  ) {
    return this.blogService.adminCreatePost(body, actor.id);
  }

  @Patch('admin/posts/:id')
  @AdminOnly()
  async updatePost(
    @Param('id', new ParseUUIDPipe()) id: string,
    @Body() body: UpdateBlogPostDto,
    @CurrentUser() actor: User,
  ) {
    return this.blogService.adminUpdatePost(id, body, actor.id);
  }

  @Delete('admin/posts/:id')
  @AdminOnly()
  async deletePost(
    @Param('id', new ParseUUIDPipe()) id: string,
    @CurrentUser() actor: User,
  ) {
    return this.blogService.adminDeletePost(id, actor.id);
  }
}
