package plugins.de.xima.craftercms.plugin.crafterwf.util

import spock.lang.Specification

class AttachmentDisplayNameSpec extends Specification {

    def 'normalizes "#displayName" for #contentPath to "#expected"'() {
        expect:
        AttachmentDisplayName.normalize(displayName, contentPath) == expected

        where:
        displayName     | contentPath                           || expected
        '  About us  '  | '/site/website/about/index.xml'       || 'About us'
        null            | '/site/website/about/index.xml'       || 'about'
        ''              | '/site/website/about/index.html'      || 'about'
        'undefined'     | '/site/website/about/index.xml'       || 'about'
        'NULL'          | '/static-assets/images/logo.png'      || 'logo.png'
        null            | '/site/components/teaser.xml'         || 'teaser.xml'
        null            | null                                  || 'Attachment'
        '   '           | ''                                    || 'Attachment'
    }
}
