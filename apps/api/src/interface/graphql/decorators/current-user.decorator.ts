import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { GqlExecutionContext } from '@nestjs/graphql';

export interface RequestUser {
  sub: number;
  username: string;
  permissions: string[];
}

export const CurrentUser = createParamDecorator(
  (data: unknown, context: ExecutionContext): RequestUser | null => {
    const ctx = GqlExecutionContext.create(context);
    return ctx.getContext().req.user ?? null;
  },
);

