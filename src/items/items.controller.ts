import {
  Controller,
  Get,
  Post,
  Put,
  Param,
  Body,
  Query,
} from '@nestjs/common';
import { ItemsService } from './items.service';
import { Item } from './item.interface';
import { CreateItemDto } from './dto/create-item.dto';

@Controller('items')
export class ItemsController {
  constructor(private readonly itemsService: ItemsService) {}

  @Get()
  findAll(@Query('q') query?: string): Item[] {
    return this.itemsService.findAll(query);
  }

  @Get(':id')
  findOne(@Param('id') id: string): Item {
    return this.itemsService.findOne(+id);
  }

  @Post()
  create(@Body() createItemDto: CreateItemDto): Item {
    return this.itemsService.create(createItemDto);
  }

  @Put(':id')
  updateFavorite(
    @Param('id') id: string,
    @Body('isFavorite') isFavorite: boolean,
  ): Item {
    return this.itemsService.updateFavorite(+id, isFavorite);
  }
}
