import app from '@adonisjs/core/services/app'
import { HttpContext, ExceptionHandler } from '@adonisjs/core/http'
import type { StatusPageRange, StatusPageRenderer } from '@adonisjs/core/types/http'
import { errors as shieldErrors } from '@adonisjs/shield'
import { errors as validationError } from '@vinejs/vine'
import { errors } from '@adonisjs/core'
import { errors as lucidErrors } from '@adonisjs/lucid'
import { errors as bounderError } from '@adonisjs/bouncer'

export default class HttpExceptionHandler extends ExceptionHandler {
  /**
   * In debug mode, the exception handler will display verbose errors
   * with pretty printed stack traces.
   */
  protected debug = !app.inProduction

  /**
   * Status pages are used to display a custom HTML pages for certain error
   * codes. You might want to enable them in production only, but feel
   * free to enable them in development as well.
   */
  protected renderStatusPages = app.inProduction

  /**
   * Status pages is a collection of error code range and a callback
   * to return the HTML contents to send as a response.
   */
  protected statusPages: Record<StatusPageRange, StatusPageRenderer> = {
    '401': (error, { inertia }) => inertia.render('errors/not_found', { error }),
    '404': (error, { inertia }) => inertia.render('errors/not_found', { error }),
    '500..599': (error, { inertia }) => inertia.render('errors/server_error', { error }),
  }

  /**
   * The method is used for handling errors and returning
   * response to the client
   */
  async handle(error: any, ctx: HttpContext) {
    const tenant = ctx.request.header('x-tenant-id') || 'default'
    if (error instanceof validationError.E_VALIDATION_ERROR) {
      ctx.response.badRequest({
        tenant,
        data: error.messages,
        message:
          (error.messages as Record<any, any>[])?.[0]?.message || 'Request contains invalid fields',
      })
      return
    }

    if (error instanceof errors.E_ROUTE_NOT_FOUND) {
      ctx.response.notFound({
        tenant,
        message: 'Requested Route Not found',
        data: error,
      })
      return
    }
    if (error instanceof lucidErrors.E_ROW_NOT_FOUND) {
      // ctx.logger.error('Database Error: ', error, error.model)
      // send to analytics service
      ctx.response.notFound({
        tenant,
        message: `${error.model?.name || 'information requested'} not available`,
        data: {
          model: error.model?.name,
        },
      })
      return
    }

    // if (error && error.code === 'E_UNAUTHORIZED_ACCESS') {
    //   ctx.response.unauthorized({
    //     tenant,
    //     message: 'Unauthorized access, please login',
    //     data: error,
    //   })
    //   return
    // }
    if (error instanceof bounderError.E_AUTHORIZATION_FAILURE) {
      ctx.response.forbidden({
        tenant,
        message: 'Access denied. No sufficient permission to continue action',
        data: error,
      })
      return
    }
    if (error.message?.toLowerCase()?.includes('connection terminated')) {
      // ctx.logger.error(error)
      // contact dev
      return ctx.response.internalServerError({
        tenant,
        message: 'Something went wrong. Please try again later.',
        data: 'Developer has been informed. Database connect error',
      })
    }
    if (error instanceof TypeError) {
      ctx.response.forbidden({
        tenant,
        message: 'Requested could not be completed. Try again',
        data: error.message,
      })
      return
    }
    if (error instanceof shieldErrors.E_BAD_CSRF_TOKEN) {
      return ctx.response
        .status(error.status)
        .send('Page has expired')
    }

    error.tenant = tenant

    return super.handle(error, ctx)
  }

  /**
   * The method is used to report error to the logging service or
   * the a third party error monitoring service.
   *
   * @note You should not attempt to send a response from this method.
   */
  async report(error: unknown, ctx: HttpContext) {
    return super.report(error, ctx)
  }
}
