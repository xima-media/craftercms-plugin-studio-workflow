package plugins.de.xima.craftercms.plugin.crafterwf.util

import org.craftercms.studio.api.v2.service.content.ContentService
import org.springframework.core.io.ByteArrayResource
import spock.lang.Specification

class ContentTypeSupportSpec extends Specification {

    def contentService = Stub(ContentService)
    def support = new ContentTypeSupport(contentService)

    def '#contentType is an unknown placeholder: #expected'() {
        expect:
        ContentTypeSupport.isUnknownPlaceholder(contentType) == expected

        where:
        contentType               || expected
        '/page/unknown'           || true
        ' /component/unknown '    || true
        '/page/entry'             || false
        null                      || false
    }

    def 'without stored content the type of #contentPath is derived from the path as #expected'() {
        given:
        contentService.contentExists(*_) >> false

        expect:
        support.resolveContentType('site', contentPath) == expected

        where:
        contentPath                           || expected
        '/static-assets/images/logo.png'      || '/asset/static'
        '/site/website/about/index.xml'       || '/page/unknown'
        '/site/components/teaser.xml'         || '/component/unknown'
        '/scripts/rest/a.get.groovy'          || null
        '  '                                  || null
    }

    def 'the content type of the stored XML wins over the path'() {
        given:
        contentService.contentExists('site', '/site/website/index.xml') >> true
        contentService.getContentAsResource('site', '/site/website/index.xml') >>
            new ByteArrayResource('<page><content-type>/page/entry</content-type></page>'.getBytes('UTF-8'))

        expect:
        support.resolveContentType('site', '/site/website/index.xml') == '/page/entry'
    }

    def 'the stored XML is read even when the existence check is denied'() {
        given:
        contentService.contentExists(*_) >> { throw new IllegalStateException('content_read required') }
        contentService.getContentAsResource('site', '/site/website/index.xml') >>
            new ByteArrayResource('<page><content-type>/page/entry</content-type></page>'.getBytes('UTF-8'))

        expect:
        support.resolveContentType('site', '/site/website/index.xml') == '/page/entry'
    }

    def 'content that cannot be read is typed by its path'() {
        given:
        contentService.contentExists(*_) >> true
        contentService.getContentAsResource(*_) >> { throw new IllegalStateException('boom') }

        expect:
        support.resolveContentType('site', '/site/website/index.xml') == '/page/unknown'
    }

    def 'resolveContentType is null without a site'() {
        expect:
        support.resolveContentType(' ', '/site/website/index.xml') == null
    }
}
