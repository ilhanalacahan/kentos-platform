import { IsNotEmpty, IsString } from 'class-validator'

import type { LogoutRequest, RefreshRequest } from '@kentos/shared'

export class RefreshDto implements RefreshRequest {
  @IsString()
  @IsNotEmpty()
  refreshToken!: string
}

export class LogoutDto implements LogoutRequest {
  @IsString()
  @IsNotEmpty()
  refreshToken!: string
}
