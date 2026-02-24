import { Controller, Get, Res } from '@nestjs/common';
import { Response } from 'express';

@Controller()
export class AppController {
  @Get()
  redirectToItems(@Res() res: Response) {
    // redirection vers la liste des bornes
    return res.redirect('/items');
  }
}
