package plugins.de.xima.craftercms.plugin.crafterwf.util

import spock.lang.Specification

class ContentTypeSupportSpec extends Specification {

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

    def 'without Studio services the type of #contentPath is derived from the path as #expected'() {
        expect:
        new ContentTypeSupport(null).resolveContentType('site', contentPath) == expected

        where:
        contentPath                           || expected
        '/static-assets/images/logo.png'      || '/asset/static'
        '/site/website/about/index.xml'       || '/page/unknown'
        '/site/components/teaser.xml'         || '/component/unknown'
        '/scripts/rest/a.get.groovy'          || null
        '  '                                  || null
    }

    def 'a type reported by the content service wins over the path'() {
        given:
        def contentService = new ContentServiceStub(item: [contentTypeId: '/page/entry'])

        expect:
        new ContentTypeSupport([contentService: contentService]).resolveContentType('site', '/site/website/index.xml') ==
            '/page/entry'
    }

    def 'resolveContentType is null without a site'() {
        expect:
        new ContentTypeSupport(null).resolveContentType(' ', '/site/website/index.xml') == null
    }

    /**
     * Stands in for Studio's content service, which the class under test finds by bean name and calls dynamically.
     */
    static class ContentServiceStub {

        Map item

        Map getContent(String siteId, String path) {
            return item
        }
    }
}
