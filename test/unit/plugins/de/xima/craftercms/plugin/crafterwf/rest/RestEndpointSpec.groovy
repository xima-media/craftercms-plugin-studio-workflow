package plugins.de.xima.craftercms.plugin.crafterwf.rest

import org.slf4j.Logger
import spock.lang.Specification

class RestEndpointSpec extends Specification {

    Logger originalLogger = RestEndpoint.logger
    Logger logger = Mock()
    Expando response = new Expando(status: null)

    def setup() {
        RestEndpoint.logger = logger
        response.setStatus = { int status -> response.status = status }
    }

    def cleanup() {
        RestEndpoint.logger = originalLogger
    }

    def 'a successful call returns the result and leaves the status alone'() {
        when:
        def result = RestEndpoint.handle(response, [siteId: 'site'], 'test/endpoint') { [value: 42] }

        then:
        result == [value: 42]
        response.status == null
        0 * logger._
    }

    def 'an api exception becomes its status and error body'() {
        when:
        def result = RestEndpoint.handle(response, [siteId: 'site'], 'test/endpoint') {
            throw exception
        }

        then:
        response.status == status
        result.error.status == status
        result.error.code == 'SOME_CODE'
        result.error.params == [id: 'x']
        result.error.detail == 'Something went wrong'
        result.error.requestId ==~ /[0-9a-f-]{36}/

        where:
        exception                                                                  || status
        new InvalidInputException('SOME_CODE', [id: 'x'], 'Something went wrong')  || 400
        new AccessDeniedException('SOME_CODE', [id: 'x'], 'Something went wrong')  || 403
        new NotFoundException('SOME_CODE', [id: 'x'], 'Something went wrong')      || 404
        new ConflictException('SOME_CODE', [id: 'x'], 'Something went wrong')      || 409
        new ServiceUnavailableException('SOME_CODE', [id: 'x'], 'Something went wrong') || 503
    }

    def 'an api exception without params returns an empty params object'() {
        when:
        def result = RestEndpoint.handle(response, [:], 'test/endpoint') {
            throw new NotFoundException('SOME_CODE', null, 'Missing')
        }

        then:
        result.error.params == [:]
    }

    def 'an unexpected exception becomes an internal error without detail'() {
        given:
        def cause = new IllegalStateException('database password wrong')
        String logged = null

        when:
        def result = RestEndpoint.handle(response, [siteId: 'site'], 'test/endpoint') { throw cause }

        then:
        1 * logger.error(_ as String, cause) >> { String line, Throwable t -> logged = line }
        response.status == 500
        result.error.code == ApiErrorCode.INTERNAL_ERROR
        result.error.params == [:]
        result.error.detail == null
        logged.contains("requestId=${result.error.requestId}")
    }

    def 'an expected failure is logged as a warning with endpoint, status, code, site and request ID only'() {
        given:
        String logged = null

        when:
        def result = RestEndpoint.handle(response, [siteId: 'site', workflowPackageId: 'secret-id'], 'test/endpoint') {
            throw new NotFoundException('SOME_CODE', [workflowPackageId: 'secret-id'], 'Package secret-id not found')
        }

        then:
        1 * logger.warn(_ as String) >> { String line -> logged = line }
        0 * logger.error(*_)
        logged == "[crafterwf] test/endpoint failed: status=404 code=SOME_CODE site=site requestId=${result.error.requestId}"
        !logged.contains('secret-id')
    }

    def 'an unavailable service is logged as a warning without stack trace'() {
        when:
        def result = RestEndpoint.handle(response, [siteId: 'site'], 'test/endpoint') {
            throw new ServiceUnavailableException(ApiErrorCode.SCHEMA_NOT_READY, [:], 'Schema outdated')
        }

        then:
        1 * logger.warn({ it.contains('status=503 code=SCHEMA_NOT_READY') })
        0 * logger.error(*_)
        response.status == 503
        result.error.code == ApiErrorCode.SCHEMA_NOT_READY
    }

    def 'a request without site logs a placeholder'() {
        when:
        RestEndpoint.handle(response, [:], 'test/endpoint') {
            throw new InvalidInputException('SOME_CODE', [:], 'Missing')
        }

        then:
        1 * logger.warn({ it.contains('site=-') })
    }
}
