import { PartialType } from '@nestjs/swagger'

import type { UpdateProductRequest } from '@kentos/shared'

import { CreateProductDto } from './create-product.dto'

export class UpdateProductDto
  extends PartialType(CreateProductDto)
  implements UpdateProductRequest {}
